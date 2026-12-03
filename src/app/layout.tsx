import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Manrope } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { CommandMenu } from "@/components/command-menu";
import { ScrollProgress } from "@/components/interactive";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { ThemeProvider } from "@/components/theme";
import { profile } from "@/content/site";
import { siteUrl } from "@/lib/site-url";
import "./globals.css";

const manrope = Manrope({ variable: "--font-manrope", subsets: ["latin"] });
const jetbrains = JetBrains_Mono({ variable: "--font-jetbrains", subsets: ["latin"] });

const title = `${profile.name} · ${profile.role}`;
const description =
  "Mamudou Saho is a web developer and frontend instructor in The Gambia, building accessible web apps with React, Next.js, TypeScript, Strapi and SQL.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  // Inner pages set their own title, e.g. "Work" -> "Work · Mamudou Saho"
  title: { default: title, template: `%s · ${profile.name}` },
  description,
  authors: [{ name: profile.name }],
  openGraph: { title, description, type: "website" },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f8f9f9" },
    { media: "(prefers-color-scheme: dark)", color: "#050d0b" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // next-themes sets the theme class before hydration
    <html lang="en" suppressHydrationWarning className={`${manrope.variable} ${jetbrains.variable}`}>
      <body>
        <ThemeProvider>
          <a
            href="#main"
            className="fixed top-2 left-2 z-50 -translate-y-24 rounded-xl bg-foreground px-4 py-2 text-sm font-semibold text-background focus-visible:translate-y-0"
          >
            Skip to content
          </a>
          {/* Backdrop: one soft, static light at the top of every page */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[820px] print:hidden bg-[radial-gradient(ellipse_70%_60%_at_50%_-10%,var(--backdrop),transparent_70%)]"
          />
          <ScrollProgress />
          <SiteHeader />
          {children}
          <SiteFooter />
          <CommandMenu />
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
