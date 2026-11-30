import { notFound } from "next/navigation";
import { getPage } from "@/lib/pages";
import { PageContent } from "@/components/sites/vinfastsaigon/content";
export default function Home() { const page = getPage("/"); if (!page) notFound(); return <PageContent page={page}/>; }
