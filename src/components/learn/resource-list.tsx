"use client";

import { useId, useState } from "react";
import { ArrowUpRight, Search } from "lucide-react";
import { resourceTopics, type Resource, type ResourceTopic } from "@/content/learn";
import { cn } from "@/lib/utils";

export function ResourceList({ items }: { items: Resource[] }) {
  const [topic, setTopic] = useState<ResourceTopic | "All">("All");
  const [query, setQuery] = useState("");
  const searchId = useId();

  const q = query.trim().toLowerCase();
  const shown = items.filter(
    (r) =>
      (topic === "All" || r.topic === topic) &&
      (!q || `${r.title} ${r.text} ${r.type} ${r.topic}`.toLowerCase().includes(q)),
  );

  return (
    <div>
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div role="group" aria-label="Filter by topic" className="flex flex-wrap gap-2">
          {(["All", ...resourceTopics] as const).map((t) => (
            <button
              key={t}
              type="button"
              aria-pressed={topic === t}
              onClick={() => setTopic(t)}
              className={cn(
                "rounded-lg border px-3.5 py-1.5 text-sm font-semibold transition-colors",
                topic === t ? "border-accent/50 bg-primary/12 text-accent" : "border-border text-muted hover:text-foreground",
              )}
            >
              {t}
            </button>
          ))}
        </div>
        <div className="relative lg:w-72">
          <label htmlFor={searchId} className="sr-only">
            Search resources
          </label>
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-subtle" aria-hidden="true" />
          <input
            id={searchId}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search, e.g. flexbox"
            className="w-full rounded-xl border border-border bg-surface py-2.5 pr-4 pl-10 text-sm outline-none placeholder:text-subtle focus-visible:border-accent"
          />
        </div>
      </div>

      <p role="status" className="mt-5 text-sm text-subtle">
        {shown.length} {shown.length === 1 ? "resource" : "resources"}
      </p>
      {shown.length > 0 ? (
        <ul className="mt-3 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {shown.map((r) => (
            <li key={r.href}>
              <a
                href={r.href}
                target="_blank"
                rel="noreferrer noopener"
                className="group flex h-full flex-col rounded-2xl border border-border bg-surface p-5 transition-colors hover:border-accent/50"
              >
                <span className="flex items-center justify-between gap-3">
                  <span className="font-mono text-xs text-accent">
                    {r.type} · {r.topic}
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-subtle transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" aria-hidden="true" />
                </span>
                <span className="mt-2 font-bold">{r.title}</span>
                <span className="mt-1 text-sm leading-relaxed text-muted">{r.text}</span>
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-6 text-muted">Nothing matches that search. Try another word.</p>
      )}
    </div>
  );
}
