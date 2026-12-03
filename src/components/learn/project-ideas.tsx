"use client";

import { useState } from "react";
import { Check, Sparkles } from "lucide-react";
import { levels, type Level, type ProjectIdea } from "@/content/learn";
import { cn } from "@/lib/utils";

const levelStyle: Record<Level, string> = {
  Beginner: "bg-accent/10 text-accent",
  Intermediate: "bg-[#6366f1]/12 text-[#6366f1] dark:text-[#a5b4fc]",
  Advanced: "bg-[#f59e0b]/12 text-[#b45309] dark:text-[#fcd34d]",
};

export function ProjectIdeas({ ideas }: { ideas: ProjectIdea[] }) {
  const [level, setLevel] = useState<Level | "All">("All");
  const shown = level === "All" ? ideas : ideas.filter((i) => i.level === level);

  return (
    <div>
      <div role="group" aria-label="Filter by level" className="flex flex-wrap gap-2">
        {(["All", ...levels] as const).map((l) => (
          <button
            key={l}
            type="button"
            aria-pressed={level === l}
            onClick={() => setLevel(l)}
            className={cn(
              "rounded-lg border px-3.5 py-1.5 text-sm font-semibold transition-colors",
              level === l ? "border-accent/50 bg-primary/12 text-accent" : "border-border text-muted hover:text-foreground",
            )}
          >
            {l}
            <span className="ml-1.5 font-mono text-xs opacity-70">{l === "All" ? ideas.length : ideas.filter((i) => i.level === l).length}</span>
          </button>
        ))}
      </div>

      <ul className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {shown.map((idea) => (
          <li key={idea.title} className="flex flex-col rounded-2xl border border-border bg-surface p-6">
            <div className="flex items-center justify-between gap-3">
              <span className={cn("rounded-md px-2 py-0.5 text-xs font-bold", levelStyle[idea.level])}>{idea.level}</span>
              <span className="font-mono text-xs text-subtle">{idea.skills.join(" · ")}</span>
            </div>
            <h2 className="mt-4 text-lg font-bold">{idea.title}</h2>
            <p className="mt-1.5 text-sm leading-relaxed text-muted">{idea.text}</p>
            <ul className="mt-4 flex-1 space-y-1.5">
              {idea.features.map((f) => (
                <li key={f} className="flex items-start gap-2 text-sm">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                  {f}
                </li>
              ))}
            </ul>
            <p className="mt-4 flex items-start gap-2 rounded-xl bg-background/60 p-3 text-sm text-muted">
              <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
              <span>
                <span className="font-semibold text-foreground">Go further: </span>
                {idea.stretch}
              </span>
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
