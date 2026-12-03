"use client";

import { Printer } from "lucide-react";

export function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex items-center gap-2 rounded-xl border border-border px-4 py-2.5 text-sm font-semibold transition-colors hover:border-accent/50 hover:text-accent print:hidden"
    >
      <Printer className="h-4 w-4" aria-hidden="true" /> Print or save as PDF
    </button>
  );
}
