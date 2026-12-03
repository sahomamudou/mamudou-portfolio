import type { Metadata } from "next";
import { ArrowUpRight, Clapperboard } from "lucide-react";
import { FaWhatsapp, FaYoutube } from "react-icons/fa6";
import { GlowCard } from "@/components/interactive";
import { Reveal } from "@/components/reveal";
import { Container, SectionHeading } from "@/components/ui";
import { VideoLibrary } from "@/components/video-library";
import { videos, whatsapp } from "@/content/site";
import { getVideos } from "@/lib/youtube";

export const metadata: Metadata = {
  title: "Videos",
  description: "Coding tutorials, project walkthroughs and tips for beginners from Mamudou Saho.",
};

function ComingSoon() {
  return (
    <div>
      <Reveal>
        <GlowCard className="flex flex-col items-start gap-5 p-8 sm:flex-row sm:items-center sm:p-10">
          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary/12 text-accent">
            <Clapperboard className="h-7 w-7" aria-hidden="true" />
          </span>
          <div>
            <p className="font-mono text-xs text-accent">coming soon/</p>
            <h2 className="mt-1 text-2xl font-extrabold tracking-tight">The first videos are on the way</h2>
            <p className="mt-2 max-w-xl leading-relaxed text-muted">
              I&apos;m preparing lessons and walkthroughs. Want to know when they&apos;re out, or have a topic you&apos;d
              like me to cover? Send me a message.
            </p>
          </div>
          <a
            href={whatsapp.withMessage("Hi Mamudou, please let me know when your first videos are out.")}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-bold text-primary-ink transition hover:brightness-110 sm:ml-auto"
          >
            <FaWhatsapp className="h-4 w-4" aria-hidden="true" /> Notify me
          </a>
        </GlowCard>
      </Reveal>

      <h2 className="mt-14 font-mono text-sm text-subtle">what to expect/</h2>
      <ul className="mt-4 grid gap-4 md:grid-cols-3">
        {videos.comingSoon.map((item, i) => (
          <li key={item.title}>
            <Reveal delay={i * 80} className="h-full">
              <GlowCard className="h-full p-6">
                <h3 className="font-bold">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{item.text}</p>
              </GlowCard>
            </Reveal>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default async function VideosPage() {
  const list = videos.channelId ? await getVideos(videos.channelId, videos.playlists) : [];
  const topics = videos.playlists.map((p) => p.label).filter((label) => list.some((v) => v.playlists.includes(label)));

  return (
    <main id="main">
      <Container label="Videos" className="pb-10">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            as="h1"
            index="05"
            label="videos"
            title="Videos"
            description="Coding tutorials, project walkthroughs and tips for beginners. Free to watch, at your own pace."
          />
          {videos.channelUrl && (
            <a
              href={videos.channelUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="mb-12 inline-flex items-center gap-2 rounded-xl border border-border px-4 py-2.5 text-sm font-semibold transition-colors hover:border-accent/50 hover:text-accent"
            >
              <FaYoutube className="h-4 w-4" aria-hidden="true" /> Subscribe on YouTube
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          )}
        </div>
        {list.length > 0 ? <VideoLibrary videos={list} topics={topics} /> : <ComingSoon />}
      </Container>
    </main>
  );
}
