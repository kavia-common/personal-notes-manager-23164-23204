import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ocean Notes",
  description: "A modern personal notes manager with Ocean Professional theme.",
  icons: [{ rel: "icon", url: "/favicon.ico" }],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen flex flex-col bg-[var(--color-background)] text-[var(--color-text)]" suppressHydrationWarning>
        {/* Top Navigation */}
        <header className="sticky top-0 z-50 border-b border-black/5 bg-white/80 backdrop-blur">
          <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div
                className="h-8 w-8 rounded-md bg-[var(--color-primary)] shadow-sm ring-1 ring-black/10"
                aria-hidden="true"
              />
              <span className="text-lg font-semibold tracking-tight">
                Ocean Notes
              </span>
            </div>
            <div className="flex items-center gap-3">
              <a
                href="#"
                className="hidden sm:inline-flex items-center rounded-md px-3 py-1.5 text-sm font-medium text-white bg-[var(--color-primary)] hover:brightness-110 transition"
                aria-label="Create new note quick action"
              >
                + New Note
              </a>
            </div>
          </nav>
        </header>

        <main className="flex-1">{children}</main>

        <footer className="border-t border-black/5 py-4 text-center text-sm text-gray-500">
          Built with Next.js • Ocean Professional Theme
        </footer>
      </body>
    </html>
  );
}
