import Link from "next/link";
import { CopyrightYear } from "@/components/copyright-year";
import { SocialLinks } from "@/components/social-links";
import { nav, profile, work } from "@/content/site";

const linkClass = "text-sm text-muted transition-colors hover:text-accent";

/** Site-wide footer with a small sitemap. */
export function SiteFooter() {
  return (
    <footer className="mx-auto max-w-6xl px-4 pt-6 pb-10 sm:px-6">
      <div className="grid gap-10 border-t border-border pt-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]">
        <div>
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

        <nav aria-label="Pages">
          <p className="font-mono text-xs text-subtle">pages/</p>
          <ul className="mt-3 space-y-2">
            <li>
              <Link href="/" className={linkClass}>
                Home
              </Link>
            </li>
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={linkClass}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Case studies">
          <p className="font-mono text-xs text-subtle">work/</p>
          <ul className="mt-3 space-y-2">
            {work.map((project) => (
              <li key={project.slug}>
                <Link href={`/work/${project.slug}`} className={linkClass}>
                  {project.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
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
