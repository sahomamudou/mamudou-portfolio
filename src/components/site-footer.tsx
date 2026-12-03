import Link from "next/link";
import { CopyrightYear } from "@/components/copyright-year";
import { SocialLinks } from "@/components/social-links";
import { profile, work } from "@/content/site";

const linkClass = "text-sm text-muted transition-colors hover:text-accent";

// Footer sitemap, in three balanced groups
const groups = [
  {
    label: "site",
    links: [
      { label: "Home", href: "/" },
      { label: "About", href: "/#about" },
      { label: "Private classes", href: "/classes" },
      { label: "Testimonials", href: "/#testimonials" },
      { label: "Contact", href: "/#contact" },
      { label: "Now", href: "/now" },
      { label: "Uses", href: "/uses" },
    ],
  },
  {
    label: "learn",
    links: [
      { label: "Learning hub", href: "/learn" },
      { label: "Roadmap", href: "/learn/roadmap" },
      { label: "Cheat sheets", href: "/learn/cheatsheets" },
      { label: "Project ideas", href: "/learn/projects" },
      { label: "Videos", href: "/videos" },
      { label: "Notes", href: "/notes" },
    ],
  },
  {
    label: "work",
    links: [{ label: "All work", href: "/work" }, ...work.map((p) => ({ label: p.title, href: `/work/${p.slug}` }))],
  },
];

/** Site-wide footer with a small sitemap. */
export function SiteFooter() {
  return (
    <footer className="print:hidden mx-auto max-w-6xl px-4 pt-6 pb-10 sm:px-6">
      <div className="grid gap-10 border-t border-border pt-12 grid-cols-2 sm:grid-cols-3 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
        <div className="col-span-2 sm:col-span-3 lg:col-span-1">
          <Link href="/" className="text-[17px] font-extrabold tracking-tight">
            {profile.logo}
            <span className="text-accent">.</span>
          </Link>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted">
            {profile.role} at JassehCodeCamp, based in {profile.location}.
          </p>
          <div className="mt-5">
            <SocialLinks />
          </div>
        </div>

        {groups.map((group) => (
          <nav key={group.label} aria-label={`Footer: ${group.label}`}>
            <p className="font-mono text-xs text-subtle">{group.label}/</p>
            <ul className="mt-3 space-y-2">
              {group.links.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={linkClass}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 sm:flex-row">
        <p className="text-sm text-subtle">
          © <CopyrightYear /> {profile.name}. Built with Next.js, TypeScript &amp; Tailwind CSS.
        </p>
        <p className="hidden font-mono text-xs text-subtle md:block">
          Press <kbd className="rounded border border-border px-1.5 py-0.5">Ctrl</kbd> +{" "}
          <kbd className="rounded border border-border px-1.5 py-0.5">K</kbd> to navigate
        </p>
      </div>
    </footer>
  );
}
