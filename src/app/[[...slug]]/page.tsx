import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { allPages, getPage } from "@/lib/pages";
import { SiteBehavior } from "@/components/sites/vinfastsaigon/site-behavior";

type Props = { params: Promise<{ slug?: string[] }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return allPages().map((p) => ({ slug: p.path === "/" ? [] : p.path.slice(1).split("/") }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = getPage((await params).slug);
  if (!page) return {};
  return {
    title: page.title,
    description: page.description,
    openGraph: page.image ? { images: [page.image] } : undefined,
  };
}

export default async function Page({ params }: Props) {
  const page = getPage((await params).slug);
  if (!page) notFound();
  return (
    <>
      <div className="site-content" dangerouslySetInnerHTML={{ __html: page.html }} />
      <SiteBehavior bodyClass={page.bodyClass} pageKey={page.pageKey} path={page.path} />
    </>
  );
}
