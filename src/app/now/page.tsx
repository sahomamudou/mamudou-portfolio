import type { Metadata } from "next";
import Link from "next/link";
import { MapPin } from "lucide-react";
import { Container, SectionHeading } from "@/components/ui";
import { now } from "@/content/notes";
import { formatDate } from "@/lib/dates";

export const metadata: Metadata = {
  title: "Now",
  description: "What Mamudou Saho is working on, teaching and learning right now.",
};

export default function NowPage() {
  return (
    <main id="main">
      <Container label="Now">
        <SectionHeading
          as="h1"
          index="07"
          label="now"
          title="What I'm doing now"
          description="A snapshot of what I'm focused on at the moment. If you're reading this a while from now, things have probably moved on."
        />
        <p className="-mt-6 mb-10 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-subtle">
          <span>
            Updated <time dateTime={now.updated}>{formatDate(now.updated)}</time>
          </span>
          <span className="inline-flex items-center gap-1">
            <MapPin className="h-3.5 w-3.5" aria-hidden="true" /> {now.location}
          </span>
        </p>
        <div className="max-w-3xl space-y-10">
          {now.groups.map((group) => (
            <section key={group.title} aria-labelledby={`now-${group.title}`} className="grid gap-3 sm:grid-cols-[140px_1fr]">
              <h2 id={`now-${group.title}`} className="font-mono text-sm text-accent">
                {group.title.toLowerCase()}/
              </h2>
              <ul className="space-y-2">
                {group.items.map((item) => (
                  <li key={item} className="text-lg leading-relaxed">
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
        <p className="mt-14 max-w-3xl border-t border-border pt-6 text-sm text-subtle">
          This is a{" "}
          <a href="https://nownownow.com/about" target="_blank" rel="noreferrer noopener" className="underline underline-offset-4 hover:text-accent">
            now page
          </a>
          . See also <Link href="/uses" className="underline underline-offset-4 hover:text-accent">what I use</Link>.
        </p>
      </Container>
    </main>
  );
}
