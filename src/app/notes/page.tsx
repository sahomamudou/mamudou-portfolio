import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container, SectionHeading } from "@/components/ui";
import { sortedNotes } from "@/content/notes";
import { formatDate } from "@/lib/dates";

export const metadata: Metadata = {
  title: "Notes",
  description: "Short notes from Mamudou Saho on web development, teaching and real-world projects.",
};

export default function NotesPage() {
  return (
    <main id="main">
      <Container label="Notes">
        <SectionHeading
          as="h1"
          index="06"
          label="notes"
          title="Notes"
          description="Short write-ups on web development, teaching and lessons from real projects."
        />
        <ul className="max-w-3xl divide-y divide-border border-y border-border">
          {sortedNotes.map((note) => (
            <li key={note.slug}>
              <Link href={`/notes/${note.slug}`} className="group block py-7">
                <p className="font-mono text-xs text-subtle">
                  <time dateTime={note.date}>{formatDate(note.date)}</time>
                  <span className="text-accent"> · {note.tags.join(", ")}</span>
                </p>
                <h2 className="mt-2 text-xl font-extrabold tracking-tight transition-colors group-hover:text-accent sm:text-2xl">
                  {note.title}
                </h2>
                <p className="mt-2 leading-relaxed text-muted">{note.summary}</p>
                <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-bold text-accent">
                  Read note <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </main>
  );
}
