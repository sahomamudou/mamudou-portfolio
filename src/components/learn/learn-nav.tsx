"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const links = [
  { href: "/learn", label: "Overview" },
  { href: "/learn/roadmap", label: "Roadmap" },
  { href: "/learn/cheatsheets", label: "Cheat sheets" },
  { href: "/learn/projects", label: "Project ideas" },
  { href: "/learn/resources", label: "Free resources" },
];

/** Tabs shared by every page of the learning hub. */
export function LearnNav() {
  const pathname = usePathname();
  return (
    <nav aria-label="Learning hub" className="-mx-4 overflow-x-auto px-4 print:hidden sm:mx-0 sm:px-0">
      <ul className="flex w-max gap-1 rounded-xl border border-border bg-surface p-1">
        {links.map((link) => {
          const active = link.href === "/learn" ? pathname === "/learn" : pathname.startsWith(link.href);
          return (
            <li key={link.href}>
              <Link
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "block rounded-lg px-3.5 py-2 text-sm font-semibold whitespace-nowrap transition-colors",
                  active ? "bg-primary/12 text-accent" : "text-muted hover:text-foreground",
                )}
              >
                {link.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
