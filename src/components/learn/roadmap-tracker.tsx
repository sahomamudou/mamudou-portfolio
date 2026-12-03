"use client";

import { useMemo, useRef, useState } from "react";
import { Check, Download, ExternalLink, RotateCcw, Upload } from "lucide-react";
import type { RoadmapStage } from "@/content/learn";
import { parseProgress, saveProgress, toggleStep, useProgressRaw } from "@/components/learn/progress-store";
import { cn } from "@/lib/utils";

function Bar({ value, label }: { value: number; label: string }) {
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuenow={Math.round(value)}
      aria-valuemin={0}
      aria-valuemax={100}
      className="h-2 overflow-hidden rounded-full bg-border"
    >
      <div className="h-full rounded-full bg-primary transition-[width] duration-500" style={{ width: `${value}%` }} />
    </div>
  );
}

export function RoadmapTracker({ stages }: { stages: RoadmapStage[] }) {
  const raw = useProgressRaw();
  const done = useMemo(() => new Set(parseProgress(raw)), [raw]);
  const fileRef = useRef<HTMLInputElement>(null);
  const [notice, setNotice] = useState("");

  const allIds = stages.flatMap((s) => s.steps.map((step) => step.id));
  const doneCount = allIds.filter((id) => done.has(id)).length;
  const percent = allIds.length ? (doneCount / allIds.length) * 100 : 0;
  const nextStep = stages.flatMap((s) => s.steps.map((step) => ({ ...step, stage: s }))).find((step) => !done.has(step.id));

  const exportProgress = () => {
    const blob = new Blob([JSON.stringify({ roadmap: [...done], saved: new Date().toISOString() }, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "my-coding-roadmap-progress.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  const importProgress = async (file: File) => {
    try {
      const data: unknown = JSON.parse(await file.text());
      const ids = data && typeof data === "object" && "roadmap" in data ? parseProgress(JSON.stringify(data.roadmap)) : [];
      const known = ids.filter((id) => allIds.includes(id));
      if (!known.length) throw new Error("empty");
      saveProgress(known);
      setNotice(`Loaded ${known.length} completed steps.`);
    } catch {
      setNotice("That file doesn't look like a saved roadmap.");
    }
  };

  return (
    <div className="grid gap-10 lg:grid-cols-[260px_1fr]">
      {/* Progress summary */}
      <aside className="lg:sticky lg:top-24 lg:self-start">
        <div className="rounded-2xl border border-border bg-surface-strong p-5">
          <p className="font-mono text-xs text-subtle">your progress/</p>
          <p className="mt-2 text-3xl font-extrabold tracking-tight">
            {Math.round(percent)}%
          </p>
          <p className="text-sm text-muted">
            {doneCount} of {allIds.length} steps done
          </p>
          <div className="mt-4">
            <Bar value={percent} label="Roadmap progress" />
          </div>
          {nextStep && (
            <a href={`#${nextStep.id}`} className="mt-5 block rounded-xl border border-accent/30 bg-accent/10 p-3 text-sm hover:border-accent/60">
              <span className="block font-mono text-xs text-accent">up next</span>
              <span className="font-semibold">{nextStep.title}</span>
            </a>
          )}
          <ul className="mt-5 hidden space-y-1.5 lg:block" aria-label="Stages">
            {stages.map((stage) => {
              const total = stage.steps.length;
              const n = stage.steps.filter((s) => done.has(s.id)).length;
              return (
                <li key={stage.id}>
                  <a href={`#${stage.id}`} className="flex items-center justify-between gap-2 rounded-lg px-2 py-1 text-sm text-muted hover:bg-surface hover:text-foreground">
                    <span className="flex items-center gap-2">
                      <span className={cn("h-2 w-2 rounded-full", n === total ? "bg-accent" : n > 0 ? "bg-accent/40" : "bg-border")} aria-hidden="true" />
                      {stage.title}
                    </span>
                    <span className="font-mono text-xs">
                      {n}/{total}
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
          <div className="mt-5 flex flex-wrap gap-2 border-t border-border pt-4">
            <button type="button" onClick={exportProgress} className="inline-flex items-center gap-1.5 rounded-lg border border-border px-2.5 py-1.5 text-xs font-semibold text-muted hover:text-foreground" title="Download your progress as a file">
              <Download className="h-3.5 w-3.5" aria-hidden="true" /> Save file
            </button>
            <button type="button" onClick={() => fileRef.current?.click()} className="inline-flex items-center gap-1.5 rounded-lg border border-border px-2.5 py-1.5 text-xs font-semibold text-muted hover:text-foreground" title="Load progress from a saved file">
              <Upload className="h-3.5 w-3.5" aria-hidden="true" /> Load file
            </button>
            <button
              type="button"
              onClick={() => {
                if (window.confirm("Clear all your ticks on this device?")) saveProgress([]);
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-border px-2.5 py-1.5 text-xs font-semibold text-muted hover:text-foreground"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" /> Reset
            </button>
            <input
              ref={fileRef}
              type="file"
              accept="application/json,.json"
              className="sr-only"
              tabIndex={-1}
              aria-hidden="true"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) importProgress(file);
                e.target.value = "";
              }}
            />
          </div>
          <p role="status" className="mt-2 text-xs text-accent">
            {notice}
          </p>
          <p className="mt-2 text-xs leading-relaxed text-subtle">
            Saved in this browser only. Use &ldquo;Save file&rdquo; to move your progress to another device.
          </p>
        </div>
      </aside>

      {/* Stages */}
      <ol className="space-y-12">
        {stages.map((stage, si) => {
          const n = stage.steps.filter((s) => done.has(s.id)).length;
          return (
            <li key={stage.id} id={stage.id} className="scroll-mt-24">
              <div className="flex items-baseline justify-between gap-4">
                <h2 className="text-2xl font-extrabold tracking-tight">
                  <span className="mr-2 font-mono text-base text-accent">{String(si + 1).padStart(2, "0")}</span>
                  {stage.title}
                </h2>
                <span className="font-mono text-xs text-subtle">
                  {n}/{stage.steps.length}
                </span>
              </div>
              <p className="mt-1 text-muted">{stage.summary}</p>
              <ul className="mt-5 space-y-3">
                {stage.steps.map((step) => {
                  const checked = done.has(step.id);
                  return (
                    <li
                      key={step.id}
                      id={step.id}
                      className={cn(
                        "flex scroll-mt-24 gap-4 rounded-2xl border p-4 transition-colors sm:p-5",
                        checked ? "border-accent/40 bg-accent/5" : "border-border bg-surface",
                      )}
                    >
                      <button
                        type="button"
                        role="checkbox"
                        aria-checked={checked}
                        aria-labelledby={`${step.id}-title`}
                        onClick={() => toggleStep(step.id)}
                        className={cn(
                          "mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border-2 transition-colors",
                          checked ? "border-primary bg-primary text-primary-ink" : "border-border hover:border-accent",
                        )}
                      >
                        {checked && <Check className="h-4 w-4" strokeWidth={3} aria-hidden="true" />}
                      </button>
                      <div className="min-w-0">
                        <h3 id={`${step.id}-title`} className={cn("font-bold", checked && "text-muted line-through decoration-accent/60")}>
                          {step.title}
                        </h3>
                        <p className="mt-1 text-sm leading-relaxed text-muted">{step.text}</p>
                        {step.link && (
                          <a
                            href={step.link.href}
                            target="_blank"
                            rel="noreferrer noopener"
                            className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-accent hover:underline"
                          >
                            {step.link.label} <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                            <span className="sr-only">(opens in a new tab)</span>
                          </a>
                        )}
                      </div>
                    </li>
                  );
                })}
              </ul>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
