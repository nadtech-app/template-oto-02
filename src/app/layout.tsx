import type { Metadata } from "next";
import "./globals.css";
import site from "@/data/site.json";
import { Header } from "@/components/sites/vinfastsaigon/header";
import { Footer } from "@/components/sites/vinfastsaigon/footer";
import { Modals } from "@/components/sites/vinfastsaigon/modals";
import { FloatingContact } from "@/components/sites/vinfastsaigon/floating-contact";

export const metadata: Metadata = {
  title: site.name,
  icons: { icon: site.logo },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="vi">
      <head>
        {/* Source theme stylesheet (Bootstrap + theme + Fancybox), unlayered so it wins over Tailwind's base layer. */}
        {/* eslint-disable-next-line @next/next/no-css-tags */}
        <link rel="stylesheet" href="/sites/vinfastsaigon/site.css" />
        {/* eslint-disable-next-line @next/next/no-css-tags */}
        <link rel="stylesheet" href="/sites/vinfastsaigon/plugin.css" />
      </head>
      <body>
        <script src="/demo-form.js" async />
        <Header />
        {children}
        <Footer />
        <Modals />
        <FloatingContact />
      </body>
    </html>
  );
}
