import type { Metadata } from "next";
import { Comic_Neue, Fredoka } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Sidebar } from "@/components/Sidebar";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Search } from "@/components/Search";

const comicNeue = Comic_Neue({
  weight: ["300", "400", "700"],
  variable: "--font-comic",
  subsets: ["latin"],
});

const fredoka = Fredoka({
  weight: ["400", "500", "600", "700"],
  variable: "--font-heading",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Agentic AI Learning Platform",
  description: "An interactive comic-inspired textbook for learning Agentic AI from first principles",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${comicNeue.variable} ${fredoka.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col font-comic bg-amber-50/40 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 selection:bg-orange-400/30 selection:text-orange-900 dark:selection:text-orange-200">
        <ThemeProvider>
          <Sidebar />
          <div className="lg:pl-72 flex-1 flex flex-col">
            <header className="sticky top-0 z-30 flex items-center justify-between gap-4 px-6 py-3.5 bg-amber-50/90 dark:bg-zinc-950/90 backdrop-blur-md border-b-2 border-orange-900/10 dark:border-orange-500/20">
              <div className="flex-1" />
              <div className="flex items-center gap-3">
                <Search />
                <ThemeToggle />
              </div>
            </header>
            <main className="flex-1">
              {children}
            </main>
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}