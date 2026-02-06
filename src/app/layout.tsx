import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Legal Pages",
  description: "Rechtliche Informationen und Lizenzbedingungen",
};

const navItems = [
  { href: "/lizenzbedingungen", label: "Lizenzbedingungen" },
];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <header className="sticky top-0 z-50 border-b border-border bg-surface/80 backdrop-blur-md">
          <nav className="mx-auto flex max-w-4xl items-center justify-between px-6 py-4">
            <Link
              href="/"
              className="text-lg font-semibold tracking-tight text-foreground"
            >
              Legal Pages
            </Link>
            <ul className="flex items-center gap-6">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-muted transition-colors hover:text-foreground"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </header>
        <main className="mx-auto max-w-4xl px-6 py-12">{children}</main>
        <footer className="border-t border-border">
          <div className="mx-auto max-w-4xl px-6 py-8 text-center text-sm text-muted">
            &copy; {new Date().getFullYear()} Firmenname. Alle Rechte
            vorbehalten.
          </div>
        </footer>
      </body>
    </html>
  );
}
