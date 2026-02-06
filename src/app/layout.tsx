import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Image from "next/image";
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
  { href: "/impressum", label: "Impressum" },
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
            <Link href="/">
              <Image
                src="/logo.png"
                alt="ESYSYNC"
                width={140}
                height={36}
                priority
              />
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
          <div className="mx-auto flex max-w-4xl items-center justify-between px-6 py-8 text-sm text-muted">
            <span>&copy;2025 ESYSYNC.COM</span>
            <Link
              href="/impressum"
              className="transition-colors hover:text-foreground"
            >
              Impressum
            </Link>
          </div>
        </footer>
      </body>
    </html>
  );
}
