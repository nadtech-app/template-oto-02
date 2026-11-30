"use client";

import Link from "next/link";
import { useState } from "react";
import { ChevronDown, Menu, Phone, X } from "lucide-react";
import site from "@/data/site.json";

type Item = { href: string; title: string; children?: Item[]; image?: string };
function NavItem({ item, close }: { item: Item; close: () => void }) {
  return <li className="group relative"><Link onClick={close} href={item.href.replace(/\.html$/, "")} className="flex items-center gap-1 py-3 font-medium text-slate-800 hover:text-blue-700">{item.title}{item.children && <ChevronDown size={15}/>}</Link>{item.children && <ul className="left-0 top-full z-20 hidden min-w-56 rounded-xl bg-white p-2 shadow-xl group-hover:block group-focus-within:block">{item.children.map(child => <li key={child.href}><Link onClick={close} href={child.href.replace(/\.html$/, "")} className="block rounded-lg px-3 py-2 hover:bg-slate-100">{child.title}</Link></li>)}</ul>}</li>;
}
export function Header() {
  const [open, setOpen] = useState(false);
  const contact = site.contact;
  return <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
    <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3 sm:px-8">
      <Link href="/" aria-label={site.name} className="shrink-0"><img src={site.logo} alt={site.name} className="h-12 w-16 object-contain" /></Link>
      <button onClick={() => setOpen(!open)} aria-label={open ? "Đóng menu" : "Mở menu"} className="rounded-lg p-2 lg:hidden">{open ? <X/> : <Menu/>}</button>
      <nav className={`${open ? "absolute left-0 right-0 top-full block border-b bg-white px-5 shadow-lg" : "hidden"} lg:static lg:block lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none`}><ul className="flex flex-col gap-2 lg:flex-row lg:items-center lg:gap-7">{(site.nav as Item[]).map(item => <NavItem key={item.href} item={item} close={() => setOpen(false)} />)}</ul></nav>
      <a href={`tel:${contact.phone}`} className="hidden items-center gap-2 rounded-full bg-blue-700 px-4 py-3 font-semibold text-white sm:flex"><Phone size={17}/><span>{contact.phoneDisplay}</span></a>
    </div>
  </header>;
}
