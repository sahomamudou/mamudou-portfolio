import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { CopyButton } from "@/components/interactive";
import { notes, sortedNotes, type NoteBlock } from "@/content/notes";
import { profile } from "@/content/site";
import { formatDate } from "@/lib/dates";

export function generateStaticParams() {
  return notes.map((note) => ({ slug: note.slug }));
}

export async function generateMetadata({ params }: PageProps<"/notes/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const note = notes.find((n) => n.slug === slug);
  if (!note) return {};
  return {
    title: note.title,
    description: note.summary,
    openGraph: { type: "article", title: note.title, description: note.summary, publishedTime: note.date },
  };
}

function Block({ block }: { block: NoteBlock }) {
  switch (block.type) {
    case "h2":
      return <h2 className="pt-4 text-2xl font-extrabold tracking-tight">{block.text}</h2>;
    case "p":
      return <p className="text-lg leading-relaxed text-muted">{block.text}</p>;
    case "list":
      return (
        <ul className="list-disc space-y-1.5 pl-6 text-lg leading-relaxed text-muted marker:text-accent">
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      );
    case "code":
      return (
        <div className="overflow-hidden rounded-xl border border-border bg-background">
          <div className="flex items-center justify-between border-b border-border px-3.5 py-1.5">
            <span className="font-mono text-xs text-subtle">{block.label ?? "code"}</span>
            <CopyButton value={block.code} label="Copy code" />
          </div>
          <pre className="overflow-x-auto p-4 font-mono text-sm leading-relaxed">
            <code>{block.code}</code>
          </pre>
        </div>
      );
  }
}

export default async function NotePage({ params }: PageProps<"/notes/[slug]">) {
  const { slug } = await params;
  const index = sortedNotes.findIndex((n) => n.slug === slug);
  if (index === -1) notFound();
  const note = sortedNotes[index];
  const other = sortedNotes.find((n) => n.slug !== note.slug);

  return (
    <main id="main" className="mx-auto max-w-3xl px-4 pt-10 pb-20 sm:px-6 sm:pt-14">
      <Link href="/notes" className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted transition-colors hover:text-accent">
        <ArrowLeft className="h-4 w-4" aria-hidden="true" /> All notes
      </Link>
      <article className="mt-8">
        <header>
          <p className="font-mono text-sm text-subtle">
            <time dateTime={note.date}>{formatDate(note.date)}</time>
            <span className="text-accent"> · {note.tags.join(", ")}</span>
          </p>
          <h1 className="mt-3 text-4xl leading-[1.1] font-extrabold tracking-[-0.03em] sm:text-5xl">{note.title}</h1>
          <p className="mt-4 text-xl leading-relaxed text-muted">{note.summary}</p>
          <p className="mt-6 text-sm text-subtle">By {profile.name}</p>
        </header>
        <div className="mt-10 space-y-6 border-t border-border pt-10">
          {note.body.map((block, i) => (
            <Block key={i} block={block} />
          ))}
        </div>
      </article>

      {other && (
        <Link href={`/notes/${other.slug}`} className="group mt-16 flex items-center justify-between gap-6 rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-accent/50">
          <div>
            <p className="font-mono text-xs text-subtle">another note/</p>
            <p className="mt-1.5 text-lg font-bold">{other.title}</p>
          </div>
          <ArrowRight className="h-5 w-5 shrink-0 text-accent transition-transform group-hover:translate-x-1" aria-hidden="true" />
        </Link>
      )}
    </main>
  );
}
