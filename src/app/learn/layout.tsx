import { LearnNav } from "@/components/learn/learn-nav";

export default function LearnLayout({ children }: LayoutProps<"/learn">) {
  return (
    <main id="main" className="mx-auto max-w-6xl px-4 pt-10 pb-20 sm:px-6 sm:pt-14">
      <LearnNav />
      <div className="mt-12">{children}</div>
    </main>
  );
}
