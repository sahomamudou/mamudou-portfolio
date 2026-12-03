"use client";

import { useId, useState } from "react";
import { FaWhatsapp } from "react-icons/fa6";
import { classes, whatsapp } from "@/content/site";

const levels = ["I'm a complete beginner", "I know some HTML & CSS", "I know some JavaScript", "I know React already"];
const topics = [...classes.tracks.map((t) => t.title), "Not sure yet"];
const formats = [...classes.formats.map((f) => f.title), "Not sure yet"];

function Field({ label, value, options, onChange }: { label: string; value: string; options: string[]; onChange: (v: string) => void }) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="text-sm font-semibold">
        {label}
      </label>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-2 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus-visible:border-accent"
      >
        {options.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
    </div>
  );
}

/** Builds a WhatsApp message from a few choices, so students don't have to work out what to write. */
export function ClassBooking() {
  const [name, setName] = useState("");
  const [level, setLevel] = useState(levels[0]);
  const [topic, setTopic] = useState(topics[0]);
  const [format, setFormat] = useState(formats[0]);
  const nameId = useId();

  const message = [
    `Hi Mamudou, ${name.trim() ? `my name is ${name.trim()} and ` : ""}I'd like to book coding classes.`,
    `Level: ${level}`,
    `I want to learn: ${topic}`,
    `Format: ${format}`,
  ].join("\n");

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <div className="space-y-5">
        <div>
          <label htmlFor={nameId} className="text-sm font-semibold">
            Your name <span className="font-normal text-subtle">(optional)</span>
          </label>
          <input
            id={nameId}
            value={name}
            onChange={(e) => setName(e.target.value)}
            autoComplete="given-name"
            placeholder="e.g. Awa"
            className="mt-2 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none placeholder:text-subtle focus-visible:border-accent"
          />
        </div>
        <Field label="Your level" value={level} options={levels} onChange={setLevel} />
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="What you want to learn" value={topic} options={topics} onChange={setTopic} />
          <Field label="Format" value={format} options={formats} onChange={setFormat} />
        </div>
      </div>

      <div className="flex flex-col">
        <p className="text-sm font-semibold">Your message</p>
        <p className="mt-2 flex-1 rounded-2xl rounded-tl-sm border border-accent/30 bg-accent/10 p-5 text-sm leading-relaxed whitespace-pre-line">
          {message}
        </p>
        <a
          href={whatsapp.withMessage(message)}
          target="_blank"
          rel="noreferrer noopener"
          className="mt-4 inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3.5 font-bold text-primary-ink transition hover:brightness-110"
        >
          <FaWhatsapp className="h-5 w-5" aria-hidden="true" /> Send on WhatsApp
          <span className="sr-only">(opens WhatsApp)</span>
        </a>
        <p className="mt-3 text-center text-xs text-subtle">
          Opens WhatsApp with this message ready. Nothing is sent until you press send.
        </p>
      </div>
    </div>
  );
}
