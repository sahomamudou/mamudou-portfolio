import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, FileText, GraduationCap, Lightbulb, Map } from "lucide-react";
import { GlowCard } from "@/components/interactive";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/ui";
import { cheatSheets, projectIdeas, resources, roadmap, startPaths } from "@/content/learn";

export const metadata: Metadata = {
  title: "Learn web development",
  description:
    "A free learning hub from Mamudou Saho: a step-by-step roadmap with progress tracking, printable cheat sheets, project ideas with Gambian themes and the best free resources.",
};

const stepCount = roadmap.reduce((n, s) => n + s.steps.length, 0);

const tools = [
  { href: "/learn/roadmap", icon: Map, title: "Roadmap", text: "Step by step from your first web page to React. Tick steps off as you go.", count: `${stepCount} steps` },
  { href: "/learn/cheatsheets", icon: FileText, title: "Cheat sheets", text: "The code you look up most, on one page. Print them or save as PDF.", count: `${cheatSheets.length} sheets` },
  { href: "/learn/projects", icon: Lightbulb, title: "Project ideas", text: "Things to build at every level, many with a Gambian twist.", count: `${projectIdeas.length} ideas` },
  { href: "/learn/resources", icon: BookOpen, title: "Free resources", text: "The best free courses, games and docs, picked and sorted for you.", count: `${resources.length} links` },
];

export default function LearnPage() {
  return (
    <>
      <SectionHeading
        as="h1"
        index="00"
        label="learn"
        title={<>Learn web development, <span className="text-gradient">free.</span></>}
        description="The roadmap, cheat sheets and project ideas I use with my students, open to everyone. No sign-up: your progress is saved in your browser."
      />

      <section aria-labelledby="start-title">
        <h2 id="start-title" className="font-mono text-sm text-subtle">
          start here/
        </h2>
        <ul className="mt-4 grid gap-4 md:grid-cols-3">
          {startPaths.map((path, i) => (
            <li key={path.title}>
              <Reveal delay={i * 80} className="h-full">
                <Link href={`/learn/roadmap#${path.stage}`} className="group block h-full">
                  <GlowCard className="flex h-full flex-col p-6 transition-colors group-hover:border-accent/40">
                    <h3 className="text-lg font-bold">{path.title}</h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{path.text}</p>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-accent">
                      Start this path
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                    </span>
                  </GlowCard>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="tools-title" className="mt-16">
        <h2 id="tools-title" className="font-mono text-sm text-subtle">
          in the hub/
        </h2>
        <ul className="mt-4 grid gap-4 sm:grid-cols-2">
          {tools.map((tool, i) => (
            <li key={tool.href}>
              <Reveal delay={(i % 2) * 80} className="h-full">
                <Link href={tool.href} className="group block h-full">
                  <div className="flex h-full gap-5 rounded-2xl border border-border bg-surface p-6 transition-colors group-hover:border-accent/50">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/12 text-accent">
                      <tool.icon className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="flex flex-wrap items-baseline gap-x-3 text-lg font-bold">
                        {tool.title} <span className="font-mono text-xs font-normal text-subtle">{tool.count}</span>
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted">{tool.text}</p>
                    </div>
                  </div>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      <Reveal className="mt-16">
        <div className="flex flex-col items-start gap-5 rounded-2xl border border-accent/30 bg-accent/10 p-6 sm:flex-row sm:items-center sm:p-8">
          <GraduationCap className="h-8 w-8 shrink-0 text-accent" aria-hidden="true" />
          <div>
            <h2 className="text-xl font-bold">Want a teacher to guide you?</h2>
            <p className="mt-1 text-muted">Private classes follow this same roadmap, at your pace, with feedback on your code.</p>
          </div>
          <Link
            href="/classes"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-bold text-primary-ink transition hover:brightness-110 sm:ml-auto"
          >
            See private classes <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </Reveal>
    </>
  );
}
