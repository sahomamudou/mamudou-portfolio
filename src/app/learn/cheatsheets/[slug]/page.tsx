import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink, Lightbulb } from "lucide-react";
import { CopyButton } from "@/components/interactive";
import { PrintButton } from "@/components/learn/print-button";
import { cheatSheets } from "@/content/learn";

export function generateStaticParams() {
  return cheatSheets.map((sheet) => ({ slug: sheet.slug }));
}

export async function generateMetadata({ params }: PageProps<"/learn/cheatsheets/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const sheet = cheatSheets.find((s) => s.slug === slug);
  if (!sheet) return {};
  return { title: `${sheet.title} cheat sheet`, description: sheet.description };
}

export default async function CheatSheetPage({ params }: PageProps<"/learn/cheatsheets/[slug]">) {
  const { slug } = await params;
  const sheet = cheatSheets.find((s) => s.slug === slug);
  if (!sheet) notFound();

  return (
    <article>
      <Link href="/learn/cheatsheets" className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted hover:text-accent print:hidden">
        <ArrowLeft className="h-4 w-4" aria-hidden="true" /> All cheat sheets
      </Link>
      <header className="mt-6 flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-2xl">
          <p className="font-mono text-sm text-accent">{sheet.level} cheat sheet</p>
          <h1 className="mt-2 text-4xl font-extrabold tracking-[-0.03em] sm:text-5xl">{sheet.title}</h1>
          <p className="mt-3 text-lg text-muted">{sheet.description}</p>
        </div>
        <PrintButton />
      </header>

      <div className="mt-10 columns-1 gap-5 lg:columns-2 print:columns-2">
        {sheet.sections.map((section) => (
          <section key={section.title} className="mb-5 break-inside-avoid rounded-2xl border border-border bg-surface p-5">
            <h2 className="text-lg font-bold">{section.title}</h2>
            <dl className="mt-3 space-y-4">
              {section.items.map((item) => (
                <div key={item.label}>
                  <dt className="flex items-center justify-between gap-3">
                    <span className="text-sm font-semibold">{item.label}</span>
                    <span className="print:hidden">
                      <CopyButton value={item.code} label={`Copy code: ${item.label}`} />
                    </span>
                  </dt>
                  <dd>
                    <pre className="mt-2 overflow-x-auto rounded-xl border border-border bg-background p-3.5 font-mono text-[13px] leading-relaxed print:whitespace-pre-wrap">
                      <code>{item.code}</code>
                    </pre>
                    {item.note && <p className="mt-1.5 text-sm text-muted">{item.note}</p>}
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        ))}
      </div>

      <section aria-labelledby="tips-title" className="mt-5 rounded-2xl border border-accent/30 bg-accent/10 p-5 break-inside-avoid">
        <h2 id="tips-title" className="flex items-center gap-2 font-bold">
          <Lightbulb className="h-5 w-5 text-accent" aria-hidden="true" /> Tips
        </h2>
        <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-muted marker:text-accent">
          {sheet.tips.map((tip) => (
            <li key={tip}>{tip}</li>
          ))}
        </ul>
      </section>

      <p className="mt-6 text-sm text-subtle">
        Full reference:{" "}
        <a href={sheet.reference.href} target="_blank" rel="noreferrer noopener" className="inline-flex items-center gap-1 font-semibold text-accent hover:underline">
          {sheet.reference.label} <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
        <span className="hidden print:inline"> · From mamudou-portfolio.vercel.app/learn</span>
      </p>
    </article>
  );
}
