import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, Check, Hammer, Plus, Quote } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import { ClassBooking } from "@/components/class-booking";
import { GlowCard } from "@/components/interactive";
import { Reveal } from "@/components/reveal";
import { Container, Initials, SectionHeading } from "@/components/ui";
import { classes, profile, testimonials, testimonialsSource, whatsapp } from "@/content/site";

export const metadata: Metadata = {
  title: "Private coding classes",
  description:
    "Private coding classes in The Gambia with Mamudou Saho, instructor at JassehCodeCamp: HTML, CSS, JavaScript and React, one-to-one or in small groups. Book on WhatsApp.",
};

const facts = [
  ["Levels", "Complete beginner to React"],
  ["Formats", "One-to-one or small group"],
  ["Languages", profile.languages.join(", ")],
  ["Teacher", "Instructor at JassehCodeCamp"],
];

// Quotes from JCC students who name Mamudou or thank the whole teaching team
const quotes = testimonials.slice(0, 3);

export default function ClassesPage() {
  return (
    <main id="main">
      {/* Intro */}
      <Container label="Private coding classes" className="pb-12 sm:pb-16">
        <div className="grid items-center gap-12 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <SectionHeading
              as="h1"
              index="03"
              label="classes"
              title={<>Learn to code with <span className="text-gradient">private classes.</span></>}
              description={classes.intro}
            />
            <Reveal className="-mt-4 flex flex-wrap gap-3">
              <a
                href="#book"
                className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3.5 font-bold text-primary-ink transition hover:brightness-110"
              >
                <FaWhatsapp className="h-4 w-4" aria-hidden="true" /> Book a class
              </a>
              <a
                href="#lessons"
                className="inline-flex items-center gap-2 rounded-xl border border-border px-6 py-3.5 font-bold transition-colors hover:border-accent/50 hover:text-accent"
              >
                See the lessons <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </a>
            </Reveal>
          </div>
          <Reveal delay={120}>
            <figure className="overflow-hidden rounded-[1.75rem] border border-border bg-surface">
              <Image
                src={profile.teachingPhoto}
                alt="Mamudou teaching a coding class"
                width={567}
                height={423}
                preload
                sizes="(min-width: 1024px) 480px, 100vw"
                className="h-auto w-full"
              />
            </figure>
          </Reveal>
        </div>

        <dl className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {facts.map(([term, value]) => (
            <div key={term} className="flex flex-col-reverse justify-end bg-surface-strong p-5">
              <dd className="mt-1 font-semibold">{value}</dd>
              <dt className="font-mono text-xs text-subtle">{term}</dt>
            </div>
          ))}
        </dl>
      </Container>

      {/* Who it's for */}
      <Container label="Who the classes are for" className="py-12 sm:py-16">
        <h2 className="font-mono text-sm text-subtle">who it&apos;s for/</h2>
        <ul className="mt-4 grid gap-4 md:grid-cols-3">
          {classes.audience.map((item, i) => (
            <li key={item.title}>
              <Reveal delay={i * 80} className="h-full">
                <GlowCard className="h-full p-6">
                  <h3 className="text-lg font-bold">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{item.text}</p>
                </GlowCard>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>

      {/* Lessons */}
      <Container id="lessons" label="Lessons" className="scroll-mt-16 py-12 sm:py-16">
        <SectionHeading
          index="01"
          label="lessons"
          title="What you'll learn"
          description="Four tracks, from your first web page to a project live on the internet. Start at the track that fits your level. Each one ends with something you build."
        />
        <ol className="grid gap-5 md:grid-cols-2">
          {classes.tracks.map((track, i) => (
            <li key={track.title}>
              <Reveal delay={(i % 2) * 80} className="h-full">
                <GlowCard className="flex h-full flex-col p-6 sm:p-7">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-accent/40 font-mono text-sm font-bold text-accent">
                      {i + 1}
                    </span>
                    <div>
                      <h3 className="text-lg font-bold">{track.title}</h3>
                      <p className="text-sm text-subtle">{track.text}</p>
                    </div>
                  </div>
                  <ul className="mt-5 flex-1 space-y-2">
                    {track.lessons.map((lesson) => (
                      <li key={lesson} className="flex items-start gap-2.5 text-sm leading-relaxed text-muted">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                        {lesson}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-5 flex items-start gap-2.5 rounded-xl border border-accent/30 bg-accent/10 p-3.5 text-sm font-semibold">
                    <Hammer className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                    <span>
                      <span className="sr-only">Project: </span>You build: {track.build}
                    </span>
                  </p>
                </GlowCard>
              </Reveal>
            </li>
          ))}
        </ol>
      </Container>

      {/* Formats */}
      <Container label="Class formats" className="py-12 sm:py-16">
        <SectionHeading
          index="02"
          label="formats"
          title="Choose how you learn"
          description="Prices depend on the format and how many lessons you want. Send a message and you'll get a clear price before you start."
        />
        <ul className="grid gap-5 md:grid-cols-2">
          {classes.formats.map((format, i) => (
            <li key={format.title}>
              <Reveal delay={i * 80} className="h-full">
                <GlowCard className="flex h-full flex-col p-7">
                  <h3 className="text-xl font-extrabold tracking-tight">{format.title}</h3>
                  <p className="mt-2 leading-relaxed text-muted">{format.text}</p>
                  <ul className="mt-5 flex-1 space-y-2">
                    {format.points.map((point) => (
                      <li key={point} className="flex items-start gap-2.5 text-sm">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                        {point}
                      </li>
                    ))}
                  </ul>
                  <a
                    href={whatsapp.withMessage(format.bookMessage)}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="mt-7 inline-flex items-center justify-center gap-2 rounded-xl border border-border px-5 py-3 text-sm font-bold transition-colors hover:border-accent/50 hover:text-accent"
                  >
                    <FaWhatsapp className="h-4 w-4" aria-hidden="true" /> Ask about price
                    <span className="sr-only">for {format.title} (opens WhatsApp)</span>
                  </a>
                </GlowCard>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>

      {/* How it works */}
      <Container label="How booking works" className="py-12 sm:py-16">
        <SectionHeading index="03" label="how it works" title="From first message to first lesson" />
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {classes.steps.map((step, i) => (
            <li key={step.title}>
              <Reveal delay={i * 70} className="h-full">
                <div className="h-full rounded-2xl border border-border bg-surface p-6">
                  <p className="font-mono text-sm text-accent">0{i + 1}</p>
                  <h3 className="mt-3 font-bold">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{step.text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </Container>

      {/* Student words */}
      <Container label="What students say" className="py-12 sm:py-16">
        <SectionHeading
          index="04"
          label="students"
          title="What students say"
          description="From students of JCC's CS Prep program, where I teach as part of the JCC team."
        />
        <ul className="grid gap-4 md:grid-cols-3">
          {quotes.map((t, i) => (
            <li key={t.name}>
              <Reveal delay={i * 80} className="h-full">
                <GlowCard className="flex h-full flex-col p-6">
                  <Quote className="h-5 w-5 text-accent" aria-hidden="true" />
                  <blockquote className="mt-4 flex-1 text-[15px] leading-relaxed text-muted">&ldquo;{t.quote}&rdquo;</blockquote>
                  <figcaption className="mt-6 flex items-center gap-3">
                    <Initials name={t.name} />
                    <div>
                      <p className="text-sm font-bold">{t.name}</p>
                      <p className="text-xs text-subtle">{t.role}</p>
                    </div>
                  </figcaption>
                </GlowCard>
              </Reveal>
            </li>
          ))}
        </ul>
        <p className="mt-5 text-sm text-subtle">
          Source:{" "}
          <a href={testimonialsSource.href} target="_blank" rel="noreferrer noopener" className="inline-flex items-center gap-1 underline underline-offset-4 hover:text-accent">
            {testimonialsSource.label} <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
          {" · "}
          <Link href="/#testimonials" className="underline underline-offset-4 hover:text-accent">
            More testimonials
          </Link>
        </p>
      </Container>

      {/* Book */}
      <Container id="book" label="Book a class" className="scroll-mt-16 py-12 sm:py-16">
        <div className="rounded-[2rem] bg-gradient-to-br from-[#2dd4bf]/60 via-border to-[#6366f1]/60 p-px">
          <div className="rounded-[calc(2rem-1px)] bg-surface-strong p-6 sm:p-10">
            <p className="font-mono text-sm text-accent">
              05. <span className="text-subtle">book</span>
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">Book your first class</h2>
            <p className="mt-3 max-w-2xl text-muted">
              Pick a few options and your WhatsApp message is written for you. Prefer email?{" "}
              <Link href="/#book-class" className="font-semibold text-accent underline-offset-4 hover:underline">
                Use the contact form
              </Link>
              .
            </p>
            <div className="mt-8">
              <ClassBooking />
            </div>
          </div>
        </div>
      </Container>

      {/* FAQ */}
      <Container label="Class questions" className="pt-12 sm:pt-16">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.5fr]">
          <SectionHeading index="06" label="faq" title="Questions about classes" />
          <div className="space-y-3">
            {classes.faq.map((item) => (
              <details key={item.q} className="group rounded-2xl border border-border bg-surface open:border-accent/40">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 font-bold [&::-webkit-details-marker]:hidden">
                  {item.q}
                  <Plus className="h-5 w-5 shrink-0 text-accent transition-transform group-open:rotate-45" aria-hidden="true" />
                </summary>
                <p className="px-5 pb-5 leading-relaxed text-muted">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </Container>
    </main>
  );
}
