import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container, SectionHeading } from "@/components/ui";
import { uses } from "@/content/notes";

export const metadata: Metadata = {
  title: "Uses",
  description: "The laptop, editor, extensions and tools Mamudou Saho uses to build and teach.",
};

export default function UsesPage() {
  return (
    <main id="main">
      <Container label="Uses">
        <SectionHeading
          as="h1"
          index="08"
          label="uses"
          title="What I use"
          description="The computer, editor and tools I use every day to build websites and teach. Students ask about this a lot."
        />
        <div className="max-w-4xl space-y-12">
          {uses.map((group) => (
            <section key={group.title} aria-labelledby={`uses-${group.title}`}>
              <h2 id={`uses-${group.title}`} className="font-mono text-sm text-accent">
                {group.title.toLowerCase()}/
              </h2>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {group.items.map((item) => (
                  <li key={item.name} className="rounded-2xl border border-border bg-surface p-5">
                    <p className="font-bold">
                      {item.href ? (
                        <a href={item.href} target="_blank" rel="noreferrer noopener" className="inline-flex items-center gap-1 hover:text-accent">
                          {item.name} <ArrowUpRight className="h-3.5 w-3.5 text-subtle" aria-hidden="true" />
                          <span className="sr-only">(opens in a new tab)</span>
                        </a>
                      ) : (
                        item.name
                      )}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-muted">{item.text}</p>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
        <p className="mt-14 max-w-3xl border-t border-border pt-6 text-sm text-subtle">
          Just starting out? The <Link href="/learn/roadmap" className="underline underline-offset-4 hover:text-accent">learning roadmap</Link> shows how to set up these tools step by step.
        </p>
      </Container>
    </main>
  );
}
