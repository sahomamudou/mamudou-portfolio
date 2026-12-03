import { cacheLife } from "next/cache";

export type Video = {
  id: string;
  title: string;
  description: string;
  published: string; // ISO date
  playlists: string[]; // labels of the playlists this video is in
};

type FeedEntry = Omit<Video, "playlists">;

const entities: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'" };
const decode = (text: string) =>
  text.replace(/&(#x?[0-9a-f]+|\w+);/gi, (match, code: string) => {
    if (code[0] !== "#") return entities[code] ?? match;
    const n = code[1].toLowerCase() === "x" ? parseInt(code.slice(2), 16) : parseInt(code.slice(1), 10);
    return Number.isNaN(n) ? match : String.fromCodePoint(n);
  });

const tag = (xml: string, name: string) => {
  const m = xml.match(new RegExp(`<${name}[^>]*>([\\s\\S]*?)</${name}>`));
  return m ? decode(m[1].trim()) : "";
};

/** Reads a public YouTube RSS feed (latest 15 videos). Returns [] if YouTube can't be reached. */
async function readFeed(query: string): Promise<FeedEntry[]> {
  try {
    const res = await fetch(`https://www.youtube.com/feeds/videos.xml?${query}`);
    if (!res.ok) return [];
    const xml = await res.text();
    return [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)].map(([, entry]) => ({
      id: tag(entry, "yt:videoId"),
      title: tag(entry, "title"),
      description: tag(entry, "media:description"),
      published: tag(entry, "published"),
    }));
  } catch {
    return [];
  }
}

/** Latest channel uploads, tagged with the playlists they belong to. Refreshed about once an hour. */
export async function getVideos(channelId: string, playlists: { label: string; id: string }[]): Promise<Video[]> {
  "use cache";
  cacheLife("hours");

  const [uploads, ...lists] = await Promise.all([
    readFeed(`channel_id=${encodeURIComponent(channelId)}`),
    ...playlists.map((p) => readFeed(`playlist_id=${encodeURIComponent(p.id)}`)),
  ]);

  // Merge channel uploads with playlist videos (playlists can hold older videos too)
  const byId = new Map<string, Video>();
  for (const v of [...uploads, ...lists.flat()]) {
    if (v.id && !byId.has(v.id)) byId.set(v.id, { ...v, playlists: [] });
  }
  lists.forEach((list, i) => {
    for (const v of list) byId.get(v.id)?.playlists.push(playlists[i].label);
  });
  return [...byId.values()].sort((a, b) => b.published.localeCompare(a.published));
}
