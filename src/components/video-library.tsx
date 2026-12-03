"use client";

import { useState } from "react";
import Image from "next/image";
import { Play } from "lucide-react";
import type { Video } from "@/lib/youtube";
import { cn } from "@/lib/utils";

const dateFormat = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric" });

/** Shows a thumbnail first and only loads YouTube's player when someone presses play (saves mobile data). */
function Player({ video, large }: { video: Video; large?: boolean }) {
  const [playing, setPlaying] = useState(false);
  // Not every video has a full-HD thumbnail, so fall back to the standard one
  const [thumb, setThumb] = useState(large ? "maxresdefault" : "hqdefault");
  return (
    <div className="relative aspect-video overflow-hidden rounded-2xl border border-border bg-surface">
      {playing ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0`}
          title={video.title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 h-full w-full"
        />
      ) : (
        <button type="button" onClick={() => setPlaying(true)} className="group absolute inset-0 h-full w-full">
          <Image
            src={`https://i.ytimg.com/vi/${video.id}/${thumb}.jpg`}
            onError={() => setThumb("hqdefault")}
            alt=""
            fill
            unoptimized
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none"
          />
          <span className="absolute inset-0 bg-black/10 transition-colors group-hover:bg-black/25" aria-hidden="true" />
          <span
            className={cn(
              "absolute top-1/2 left-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-primary text-primary-ink shadow-lg transition-transform group-hover:scale-110",
              large ? "h-16 w-16" : "h-12 w-12",
            )}
            aria-hidden="true"
          >
            <Play className={cn("translate-x-0.5 fill-current", large ? "h-6 w-6" : "h-5 w-5")} />
          </span>
          <span className="sr-only">Play video: {video.title}</span>
        </button>
      )}
    </div>
  );
}

function Meta({ video }: { video: Video }) {
  return (
    <p className="font-mono text-xs text-subtle">
      <time dateTime={video.published}>{dateFormat.format(new Date(video.published))}</time>
      {video.playlists.length > 0 && <span className="text-accent"> · {video.playlists.join(", ")}</span>}
    </p>
  );
}

export function VideoLibrary({ videos, topics }: { videos: Video[]; topics: string[] }) {
  const [topic, setTopic] = useState("All");
  const [latest, ...rest] = videos;
  const shown = topic === "All" ? rest : videos.filter((v) => v.playlists.includes(topic));

  return (
    <div>
      {/* Newest video, large */}
      {topic === "All" && (
        <article className="grid gap-6 lg:grid-cols-[1.6fr_1fr] lg:items-center">
          <Player video={latest} large />
          <div>
            <p className="font-mono text-xs text-accent">latest video/</p>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">{latest.title}</h2>
            <div className="mt-2">
              <Meta video={latest} />
            </div>
            {latest.description && (
              <p className="mt-4 line-clamp-5 leading-relaxed whitespace-pre-line text-muted">{latest.description}</p>
            )}
          </div>
        </article>
      )}

      {topics.length > 0 && (
        <div role="group" aria-label="Filter by topic" className="mt-14 flex flex-wrap gap-2">
          {["All", ...topics].map((t) => (
            <button
              key={t}
              type="button"
              aria-pressed={topic === t}
              onClick={() => setTopic(t)}
              className={cn(
                "rounded-lg border px-3.5 py-1.5 text-sm font-semibold transition-colors",
                topic === t ? "border-accent/50 bg-primary/12 text-accent" : "border-border text-muted hover:text-foreground",
              )}
            >
              {t}
            </button>
          ))}
        </div>
      )}

      {shown.length > 0 ? (
        <ul className={cn("grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3", topics.length ? "mt-6" : "mt-14")}>
          {shown.map((video) => (
            <li key={video.id}>
              <Player video={video} />
              <h3 className="mt-4 font-bold leading-snug">{video.title}</h3>
              <div className="mt-1.5">
                <Meta video={video} />
              </div>
            </li>
          ))}
        </ul>
      ) : (
        topic !== "All" && <p className="mt-6 text-muted">No videos in this topic yet.</p>
      )}
    </div>
  );
}
