import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { GlowCard } from "@/components/interactive";
import { SectionHeading } from "@/components/ui";
import { cheatSheets } from "@/content/learn";

export const metadata: Metadata = {
  title: "Cheat sheets",
  description: "Printable cheat sheets for HTML, CSS Flexbox & Grid and JavaScript arrays.",
};

export default function CheatSheetsPage() {
  return (
    <>
      <SectionHeading
        as="h1"
        index="02"
        label="cheat sheets"
        title="Cheat sheets"
        description="The code you look up most, on one page each. Copy any example, or print the sheet and keep it next to your laptop."
      />
      <ul className="grid gap-5 md:grid-cols-3">
        {cheatSheets.map((sheet) => (
          <li key={sheet.slug}>
            <Link href={`/learn/cheatsheets/${sheet.slug}`} className="group block h-full">
              <GlowCard className="flex h-full flex-col p-6 transition-colors group-hover:border-accent/40">
                <p className="font-mono text-xs text-accent">
                  {sheet.level} · {sheet.sections.length} sections
                </p>
                <h2 className="mt-2 text-xl font-extrabold tracking-tight">{sheet.title}</h2>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{sheet.description}</p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-accent">
                  Open sheet <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </GlowCard>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
