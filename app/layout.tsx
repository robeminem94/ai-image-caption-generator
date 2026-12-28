import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI Image Caption Generator",
  description: "Generate alt text, image captions, SEO descriptions, and content ideas from uploaded images.",
};

const navigation = [
  { href: "/analyze", label: "Analyze" },
  { href: "/saved", label: "Saved" },
  { href: "/about", label: "About" },
];

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <div className="flex min-h-screen flex-col">
          <header className="sticky top-0 z-30 border-b border-white/70 bg-white/80 backdrop-blur-xl">
            <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-6 lg:px-8">
              <Link href="/" className="flex items-center gap-3 font-semibold text-slate-950">
                <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-950 text-sm text-white">
                  AI
                </span>
                <span>Image Caption Generator</span>
              </Link>
              <div className="hidden items-center gap-6 text-sm font-medium text-slate-600 sm:flex">
                {navigation.map((item) => (
                  <Link key={item.href} href={item.href} className="transition hover:text-slate-950">
                    {item.label}
                  </Link>
                ))}
              </div>
              <Link
                href="/analyze"
                className="rounded-full bg-slate-950 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-slate-800"
              >
                Analyze
              </Link>
            </nav>
            <nav
              aria-label="Mobile"
              className="flex justify-center gap-4 border-t border-slate-100 text-sm font-medium text-slate-600 sm:hidden"
            >
              {navigation.map((item) => (
                <Link key={item.href} href={item.href} className="px-3 py-3 transition hover:text-slate-950">
                  {item.label}
                </Link>
              ))}
            </nav>
          </header>
          <main className="flex-1">{children}</main>
          <footer className="border-t border-white/70 bg-white/60">
            <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-8 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
              <p>Portfolio demo built with Next.js, TypeScript, Tailwind CSS, and OpenAI vision.</p>
              <p>Review important AI outputs before publishing.</p>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
