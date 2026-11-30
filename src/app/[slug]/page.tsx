import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { allPages, getPage } from "@/lib/pages";
import { PageContent } from "@/components/sites/vinfastsaigon/content";
type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return allPages().filter(p => !p.path.startsWith("/author/") && p.path !== "/").map(p => ({slug:p.path.slice(1).replace(/\.html$/,"")})); }
export async function generateMetadata({params}:Props):Promise<Metadata> { const {slug}=await params; const page=getPage(`/${slug}.html`); return page ? {title:page.title,description:page.description,openGraph:page.image?{images:[page.image]}:undefined} : {}; }
export default async function Page({params}:Props) { const {slug}=await params; const page=getPage(`/${slug}.html`); if(!page) notFound(); return <PageContent page={page}/>; }
