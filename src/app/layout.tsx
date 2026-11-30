import type { Metadata } from "next";
import "./globals.css";
import site from "@/data/site.json";
import { Header } from "@/components/sites/vinfastsaigon/header";
import { Footer } from "@/components/sites/vinfastsaigon/footer";
import { FloatingContact } from "@/components/sites/vinfastsaigon/floating-contact";
export const metadata: Metadata = { title: { default: site.name, template: `%s | ${site.name}` }, description: "Tư vấn và báo giá xe điện VinFast tại TP. Hồ Chí Minh.", icons: { icon: site.logo } };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="vi" suppressHydrationWarning><head><link rel="preconnect" href="https://fonts.googleapis.com"/><link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous"/><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@300;400;500;600;700&display=swap"/></head><body suppressHydrationWarning><Header/><div className="min-h-[55vh]">{children}</div><Footer/><FloatingContact/></body></html>; }
