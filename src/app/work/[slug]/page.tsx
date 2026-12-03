import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, LayoutGrid, Lock } from "lucide-react";
import { GlowCard } from "@/components/interactive";
import { Reveal } from "@/components/reveal";
import { BrowserFrame, RoleBadge, TechList } from "@/components/ui";
import { work } from "@/content/site";
import { cn } from "@/lib/utils";

// Pre-render every case study at build time
export function generateStaticParams() {
  return work.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = work.find((p) => p.slug === slug);
  if (!project) return {};
  return { title: project.title, description: project.description };
}

const sections = [
  { id: "overview", label: "Overview" },
  { id: "challenge", label: "The challenge" },
  { id: "role", label: "What I did" },
  { id: "features", label: "Key features" },
  { id: "results", label: "Results" },
  { id: "gallery", label: "In the field" },
] as const;

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <Reveal>
      <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-28">
        <h2 id={`${id}-title`} className="text-2xl font-extrabold tracking-tight">
          {title}
        </h2>
        <div className="mt-4">{children}</div>
      </section>
    </Reveal>
  );
}

function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2.5">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2.5 leading-relaxed text-muted">
          <Check className="mt-1 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
          {item}
        </li>
      ))}
    </ul>
  );
}

export default async function CaseStudyPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const index = work.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();
  const project = work[index];
  const prev = work[(index - 1 + work.length) % work.length];
  const next = work[(index + 1) % work.length];

  const present = sections.filter(
    (s) => (s.id !== "results" || project.outcome?.length) && (s.id !== "gallery" || project.gallery?.length),
  );
  const address = project.href ? new URL(project.href).host.replace(/^www\./, "") : "private client app";

  return (
    <main id="main" className="mx-auto max-w-5xl px-4 pt-10 pb-20 sm:px-6 sm:pt-14">
      <Link
        href="/work"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted transition-colors hover:text-accent"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" /> All work
      </Link>

      {/* Header */}
      <header className="mt-8">
        <p className="font-mono text-sm text-accent">{project.category}</p>
        <h1 className="mt-3 text-4xl leading-[1.08] font-extrabold tracking-[-0.03em] sm:text-5xl">{project.title}</h1>
        <RoleBadge role={project.role} />
        <p className="mt-5 max-w-3xl text-lg leading-relaxed text-muted">{project.description}</p>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          {project.href ? (
            <a
              href={project.href}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-2 rounded-xl bg-foreground px-5 py-3 text-sm font-bold text-background transition hover:opacity-90"
            >
              {project.linkLabel ?? "Visit site"} <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          ) : (
            <p className="inline-flex items-center gap-2 rounded-xl border border-border px-4 py-2.5 text-sm font-semibold text-muted">
              <Lock className="h-4 w-4" aria-hidden="true" />
              {project.privateNote}
            </p>
          )}
        </div>
      </header>

      {/* Facts */}
      <dl className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
        {[
          ["Client", project.client],
          ["My role", project.role],
          ["Team", project.team],
          ["Status", project.status],
        ].map(([term, value]) => (
          <div key={term} className="flex flex-col-reverse justify-end bg-surface-strong p-5">
            <dd className="mt-1 font-semibold">{value}</dd>
            <dt className="font-mono text-xs text-subtle">{term}</dt>
          </div>
        ))}
      </dl>

      <div className="mt-10">
        <BrowserFrame
          src={project.image}
          alt={`${project.title} screenshot`}
          width={project.imageSize.width}
          height={project.imageSize.height}
          address={address}
          priority
          sizes="(min-width: 1024px) 1000px, 100vw"
        />
      </div>

      <div className="mt-14 grid gap-12 lg:grid-cols-[200px_1fr]">
        {/* Jump links */}
        <nav aria-label="On this page" className="hidden lg:block">
          <div className="sticky top-28">
            <p className="font-mono text-xs text-subtle">on this page/</p>
            <ul className="mt-3 space-y-2 border-l border-border">
              {present.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="-ml-px block border-l border-transparent pl-4 text-sm text-muted transition-colors hover:border-accent hover:text-foreground">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <p className="font-mono text-xs text-subtle">built with/</p>
              <div className="mt-3">
                <TechList items={project.tech} />
              </div>
            </div>
          </div>
        </nav>

        <div className="space-y-14">
          <Section id="overview" title="Overview">
            <p className="text-lg leading-relaxed text-muted">{project.overview}</p>
          </Section>
          <Section id="challenge" title="The challenge">
            <p className="text-lg leading-relaxed text-muted">{project.challenge}</p>
          </Section>
          <Section id="role" title="What I did">
            <CheckList items={project.contributions} />
          </Section>
          <Section id="features" title="Key features">
            <ul className="grid gap-3 sm:grid-cols-2">
              {project.features.map((feature) => (
                <li key={feature}>
                  <GlowCard className="h-full p-5 text-sm leading-relaxed">{feature}</GlowCard>
                </li>
              ))}
            </ul>
          </Section>
          {project.outcome?.length ? (
            <Section id="results" title="Results">
              <ul className="grid gap-3 sm:grid-cols-3">
                {project.outcome.map((item) => (
                  <li key={item} className="rounded-2xl border border-accent/30 bg-accent/10 p-5 font-bold">
                    {item}
                  </li>
                ))}
              </ul>
            </Section>
          ) : null}
          {project.gallery?.length ? (
            <Section id="gallery" title="In the field">
              <ul className="grid auto-rows-[150px] grid-cols-2 gap-3 sm:auto-rows-[190px] md:grid-cols-4">
                {project.gallery.map((photo) => (
                  <li key={photo.src} className={cn("relative overflow-hidden rounded-2xl bg-surface", photo.span)}>
                    <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 1024px) 400px, 50vw" className="object-cover" />
                    <span className="absolute bottom-2 left-2 rounded-lg bg-black/70 px-2.5 py-1 text-xs font-semibold text-white">
                      {photo.caption}
                    </span>
                  </li>
                ))}
              </ul>
            </Section>
          ) : null}

          {/* Mobile: tech list (shown in the sidebar on large screens) */}
          <div className="lg:hidden">
            <p className="font-mono text-xs text-subtle">built with/</p>
            <div className="mt-3">
              <TechList items={project.tech} />
            </div>
          </div>
        </div>
      </div>

      {/* Move between projects, or go back to the list */}
      <nav aria-label="More projects" className="mt-20 border-t border-border pt-10">
        <div className="grid gap-4 sm:grid-cols-2">
          <Link href={`/work/${prev.slug}`} className="group block">
            <GlowCard className="flex h-full items-center gap-5 p-6 transition-colors group-hover:border-accent/40">
              <ArrowLeft className="h-5 w-5 shrink-0 text-accent transition-transform group-hover:-translate-x-1" aria-hidden="true" />
              <div>
                <p className="font-mono text-xs text-subtle">previous project/</p>
                <p className="mt-1.5 text-xl font-extrabold tracking-tight">{prev.title}</p>
                <p className="mt-0.5 text-sm text-muted">{prev.category}</p>
              </div>
            </GlowCard>
          </Link>
          <Link href={`/work/${next.slug}`} className="group block">
            <GlowCard className="flex h-full items-center justify-end gap-5 p-6 text-right transition-colors group-hover:border-accent/40">
              <div>
                <p className="font-mono text-xs text-subtle">next project/</p>
                <p className="mt-1.5 text-xl font-extrabold tracking-tight">{next.title}</p>
                <p className="mt-0.5 text-sm text-muted">{next.category}</p>
              </div>
              <ArrowRight className="h-5 w-5 shrink-0 text-accent transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </GlowCard>
          </Link>
        </div>
        <p className="mt-8 text-center">
          <Link
            href="/work"
            className="inline-flex items-center gap-2 rounded-xl border border-border px-5 py-2.5 text-sm font-semibold transition-colors hover:border-accent/50 hover:text-accent"
          >
            <LayoutGrid className="h-4 w-4" aria-hidden="true" /> Back to all work
          </Link>
        </p>
      </nav>
    </main>
  );
}
