import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Lock } from "lucide-react";
import { GlowCard } from "@/components/interactive";
import { Reveal } from "@/components/reveal";
import { Container, RoleBadge, SectionHeading, TechList } from "@/components/ui";
import { work } from "@/content/site";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Case studies from Mamudou Saho: Boutique.gm business software, a project tracker for an architecture firm, client CMSs and his own web studio.",
};

export default function WorkPage() {
  return (
    <main id="main">
      <Container label="Work" className="pb-10 sm:pb-12">
        <SectionHeading
          as="h1"
          index="04"
          label="work"
          title="Selected work"
          description="Real products and client projects. Open any project for the full story: the problem, my role, what was built and how it turned out."
        />

        <ul className="grid gap-5 md:grid-cols-2">
          {work.map((project, i) => (
            <li key={project.slug} className={i === 0 ? "md:col-span-2" : undefined}>
              <Reveal delay={(i % 2) * 80} className="h-full">
                <Link href={`/work/${project.slug}`} className="group block h-full">
                  <GlowCard
                    className={
                      i === 0
                        ? "grid h-full overflow-hidden transition-colors group-hover:border-accent/40 lg:grid-cols-[1.4fr_1fr]"
                        : "flex h-full flex-col overflow-hidden transition-colors group-hover:border-accent/40"
                    }
                  >
                    <div
                      className={
                        i === 0
                          ? "relative aspect-[2.19/1] overflow-hidden border-b border-border lg:aspect-auto lg:min-h-[340px] lg:border-r lg:border-b-0"
                          : "relative aspect-[2.17/1] overflow-hidden border-b border-border"
                      }
                    >
                      <Image
                        src={project.image}
                        alt={`${project.title} screenshot`}
                        fill
                        sizes={i === 0 ? "(min-width: 1024px) 640px, 100vw" : "(min-width: 768px) 560px, 100vw"}
                        className="object-cover object-left-top transition-transform duration-700 group-hover:scale-[1.03] motion-reduce:transition-none"
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-6 sm:p-7">
                      <p className="font-mono text-xs text-accent">{project.category}</p>
                      <h2 className="mt-2 text-2xl font-extrabold tracking-tight">{project.title}</h2>
                      <RoleBadge role={project.role} />
                      <p className="mt-3 text-sm leading-relaxed text-muted">{project.description}</p>
                      <div className="mt-5">
                        <TechList items={project.tech} />
                      </div>
                      <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-bold text-accent">
                        Read case study
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                      </span>
                    </div>
                  </GlowCard>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>

      {/* Compact archive: everything at a glance */}
      <Container label="Project archive" className="pt-6 sm:pt-8">
        <Reveal>
          <h2 className="font-mono text-sm text-subtle">archive/</h2>
          <div className="mt-4 overflow-x-auto rounded-2xl border border-border">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="bg-surface text-xs text-subtle">
                <tr>
                  <th scope="col" className="px-5 py-3 font-semibold">Project</th>
                  <th scope="col" className="px-5 py-3 font-semibold">Made for</th>
                  <th scope="col" className="px-5 py-3 font-semibold">My role</th>
                  <th scope="col" className="px-5 py-3 font-semibold">Status</th>
                  <th scope="col" className="px-5 py-3 font-semibold">
                    <span className="sr-only">Link</span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {work.map((project) => (
                  <tr key={project.slug} className="transition-colors hover:bg-surface">
                    <th scope="row" className="px-5 py-4 font-bold">
                      <Link href={`/work/${project.slug}`} className="hover:text-accent">
                        {project.title}
                      </Link>
                    </th>
                    <td className="px-5 py-4 text-muted">{project.client}</td>
                    <td className="px-5 py-4 text-muted">{project.role}</td>
                    <td className="px-5 py-4 text-muted">{project.status}</td>
                    <td className="px-5 py-4 text-right">
                      {project.href ? (
                        <a
                          href={project.href}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="inline-flex items-center gap-1 font-semibold text-accent hover:underline"
                        >
                          Visit <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          <span className="sr-only">{project.title} (opens in a new tab)</span>
                        </a>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-subtle">
                          <Lock className="h-3.5 w-3.5" aria-hidden="true" /> Private
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
      </Container>
    </main>
  );
}
