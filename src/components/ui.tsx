import Image from "next/image";
import { Reveal } from "@/components/reveal";
import { cn } from "@/lib/utils";

export function SectionHeading({
  index,
  label,
  title,
  description,
  align = "left",
  as: Heading = "h2",
}: {
  index: string;
  label: string;
  title: React.ReactNode;
  description?: string;
  align?: "left" | "center";
  as?: "h1" | "h2";
}) {
  return (
    <Reveal className={cn("mb-12 max-w-2xl", align === "center" && "mx-auto text-center")}>
      <p className="font-mono text-sm text-accent">
        {index}. <span className="text-subtle">{label}</span>
      </p>
      <Heading className="mt-3 text-4xl leading-[1.08] font-extrabold tracking-[-0.03em] sm:text-5xl">{title}</Heading>
      {description && <p className="mt-4 text-lg leading-relaxed text-muted">{description}</p>}
    </Reveal>
  );
}

export function Chip({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-lg border border-border bg-surface px-3 py-1.5 text-sm font-medium">
      {children}
    </span>
  );
}

export function Container({
  id,
  label,
  children,
  className,
}: {
  id?: string;
  label: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section id={id} aria-label={label} className={cn("mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28", className)}>
      {children}
    </section>
  );
}

export function TechList({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2" aria-label="Technologies used">
      {items.map((t) => (
        <li key={t} className="rounded-md bg-accent/10 px-2.5 py-1 font-mono text-xs text-accent">
          {t}
        </li>
      ))}
    </ul>
  );
}

export function RoleBadge({ role }: { role: string }) {
  return (
    <p className="mt-2 inline-flex w-fit items-center gap-1.5 rounded-md border border-border px-2 py-0.5 text-xs font-semibold text-muted">
      <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
      <span className="sr-only">My role: </span>
      {role}
    </p>
  );
}

export function Initials({ name }: { name: string }) {
  return (
    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#2dd4bf] to-[#6366f1] text-sm font-bold text-white">
      {name
        .split(" ")
        .map((p) => p[0])
        .join("")
        .slice(0, 2)}
    </span>
  );
}

/** A screenshot shown inside a simple browser window. */
export function BrowserFrame({
  src,
  alt,
  width,
  height,
  address,
  priority,
  sizes = "(min-width: 1280px) 1100px, 100vw",
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  address: string;
  priority?: boolean;
  sizes?: string;
}) {
  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-surface shadow-xl shadow-black/10">
      <div className="flex items-center gap-2 border-b border-border bg-surface px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        <span className="ml-3 truncate rounded-md bg-background px-3 py-0.5 font-mono text-xs text-subtle">{address}</span>
      </div>
      <Image src={src} alt={alt} width={width} height={height} sizes={sizes} preload={priority} className="h-auto w-full" />
    </div>
  );
}
