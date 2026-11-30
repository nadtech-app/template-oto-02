import { notFound } from "next/navigation";
import { allPages, getPage } from "@/lib/pages";
import { PageContent } from "@/components/sites/vinfastsaigon/content";
export const dynamicParams = false;
export function generateStaticParams(){return allPages().filter(p=>p.path.startsWith("/author/")).map(p=>({slug:p.path.split("/").pop()!.replace(/\.html$/,"")}));}
export default async function Author({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const page=getPage(`/author/${slug}.html`);if(!page)notFound();return <PageContent page={page}/>;}
