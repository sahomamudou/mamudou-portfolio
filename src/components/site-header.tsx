"use client";

import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Command, Menu, Search, X } from "lucide-react";
import { OPEN_COMMAND_MENU } from "@/components/command-menu";
import { ThemeToggle } from "@/components/theme";
import { isGroup, nav, profile, type NavGroup, type NavLink } from "@/content/site";
import { cn } from "@/lib/utils";

const sectionIds = nav.flatMap((item) => (!isGroup(item) && item.section ? [item.section] : []));

/** Home-page section in view (scroll-spy), and whether the page has scrolled away from the top. */
function useScrollState(onHome: boolean) {
  const [section, setSection] = useState("");
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const update = () => {
      setScrolled(window.scrollY > 8);
      if (!onHome) return;
      const marker = window.scrollY + window.innerHeight * 0.35;
      let current = "";
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= marker && marker < el.offsetTop + el.offsetHeight) current = id;
      }
      setSection(current);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [onHome]);
  return { section: onHome ? section : "", scrolled };
}

const linkBase = "rounded-lg px-3 py-2 text-sm font-medium transition-colors";
const linkState = (active: boolean) => (active ? "bg-primary/12 text-accent" : "text-muted hover:text-foreground");

/** "Resources ▾" dropdown. Opens on click, closes on Escape, outside click or navigation. */
function NavDropdown({ group, active, pathname }: { group: NavGroup; active: boolean; pathname: string }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLLIElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuId = useId();
  const [openedAt, setOpenedAt] = useState(pathname);

  // Close when the route changes
  if (open && openedAt !== pathname) {
    setOpen(false);
    setOpenedAt(pathname);
  }

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <li
      ref={ref}
      className="relative"
      onBlur={(e) => {
        if (!ref.current?.contains(e.relatedTarget as Node)) setOpen(false);
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => {
          setOpen((v) => !v);
          setOpenedAt(pathname);
        }}
        className={cn(linkBase, "inline-flex items-center gap-1", linkState(active))}
      >
        {group.label}
        <ChevronDown className={cn("h-3.5 w-3.5 transition-transform", open && "rotate-180")} aria-hidden="true" />
      </button>
      <ul
        id={menuId}
        hidden={!open}
        className="absolute top-full left-1/2 mt-2 w-72 -translate-x-1/2 rounded-2xl border border-border bg-surface-strong p-2 shadow-xl"
      >
        {group.items.map((item) => {
          const current = pathname === item.href || pathname.startsWith(`${item.href}/`);
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={current ? "page" : undefined}
                onClick={() => setOpen(false)}
                className={cn(
                  "block rounded-xl px-3 py-2.5 transition-colors hover:bg-primary/8",
                  current && "bg-primary/12",
                )}
              >
                <span className={cn("block text-sm font-semibold", current && "text-accent")}>{item.label}</span>
                {item.text && <span className="mt-0.5 block text-xs text-subtle">{item.text}</span>}
              </Link>
            </li>
          );
        })}
      </ul>
    </li>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const onHome = pathname === "/";
  const { section, scrolled } = useScrollState(onHome);
  const [open, setOpen] = useState(false);
  const isMac = useSyncExternalStore(
    () => () => {},
    () => /Mac|iPhone|iPad/.test(navigator.platform),
    () => false,
  );

  // Home page: follow the scroll. Other pages: match the route (e.g. /work/felcba -> Work).
  const linkActive = (item: NavLink) =>
    onHome ? !!item.section && section === item.section : !item.href.startsWith("/#") && pathname.startsWith(item.href);
  const groupActive = (group: NavGroup) => group.items.some((item) => pathname === item.href || pathname.startsWith(`${item.href}/`));

  return (
    <header
      className={cn(
        "sticky top-0 z-40 px-4 transition-colors duration-300 print:hidden sm:px-6",
        scrolled || open ? "bg-background/80 backdrop-blur-xl" : "bg-transparent",
      )}
    >
      <nav aria-label="Main" className="mx-auto flex max-w-6xl items-center justify-between gap-4 py-4">
        <Link href="/" className="text-[17px] font-extrabold tracking-tight">
          {profile.logo}
          <span className="text-accent">.</span>
        </Link>

        <ul className="hidden items-center gap-0.5 lg:flex">
          {nav.map((item) =>
            isGroup(item) ? (
              <NavDropdown key={item.label} group={item} active={groupActive(item)} pathname={pathname} />
            ) : (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={linkActive(item) ? "page" : undefined}
                  className={cn(linkBase, linkState(linkActive(item)))}
                >
                  {item.label}
                </Link>
              </li>
            ),
          )}
        </ul>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => window.dispatchEvent(new Event(OPEN_COMMAND_MENU))}
            aria-label="Open command menu"
            className="hidden h-10 items-center gap-2 rounded-xl border border-border px-3 text-sm text-subtle transition-colors hover:text-foreground sm:flex"
          >
            <Search className="h-4 w-4" aria-hidden="true" />
            <kbd className="flex items-center gap-0.5 font-mono text-xs">
              {isMac ? <Command className="h-3 w-3" aria-hidden="true" /> : "Ctrl "}K
            </kbd>
          </button>
          <ThemeToggle />
          <Link
            href="/#contact"
            className="hidden rounded-xl bg-primary px-4 py-2.5 text-sm font-bold text-primary-ink transition hover:brightness-110 sm:inline-block"
          >
            Let&apos;s talk
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-border lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {open && (
        <div id="mobile-nav" className="mx-auto max-h-[calc(100dvh-80px)] max-w-6xl overflow-y-auto pb-4 lg:hidden">
          <ul className="space-y-1">
            {nav.map((item) =>
              isGroup(item) ? (
                <li key={item.label} className="pt-2">
                  <p className="px-4 pb-1 font-mono text-xs text-subtle">{item.label.toLowerCase()}/</p>
                  <ul className="grid grid-cols-2 gap-1">
                    {item.items.map((sub) => {
                      const current = pathname === sub.href || pathname.startsWith(`${sub.href}/`);
                      return (
                        <li key={sub.href}>
                          <Link
                            href={sub.href}
                            onClick={() => setOpen(false)}
                            aria-current={current ? "page" : undefined}
                            className={cn("block rounded-xl px-4 py-2.5 font-medium", current ? "bg-primary/12 text-accent" : "text-muted")}
                          >
                            {sub.label}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </li>
              ) : (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    aria-current={linkActive(item) ? "page" : undefined}
                    className={cn("block rounded-xl px-4 py-3 font-medium", linkActive(item) ? "bg-primary/12 text-accent" : "text-muted")}
                  >
                    {item.label}
                  </Link>
                </li>
              ),
            )}
            <li className="p-1 pt-3">
              <Link
                href="/#contact"
                onClick={() => setOpen(false)}
                className="block rounded-xl bg-primary py-3 text-center font-bold text-primary-ink"
              >
                Let&apos;s talk
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
