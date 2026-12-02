import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { allPages, getPage } from "@/lib/pages";
import { SiteBehavior } from "@/components/sites/vinfastsaigon/site-behavior";

export const dynamicParams = false;

export function generateStaticParams() {
  return allPages()
    .filter((p) => p.route !== "page-not-found")
    .map((p) => ({ slug: p.route ? `${p.route}.html`.split("/") : [] }));
}

type Props = { params: Promise<{ slug?: string[] }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = getPage((await params).slug);
  return page ? { title: page.title, description: page.description } : {};
}

export default async function Page({ params }: Props) {
  const page = getPage((await params).slug);
  if (!page) notFound();
  return (
    <>
      <div style={{ display: "contents" }} suppressHydrationWarning dangerouslySetInnerHTML={{ __html: page.html }} />
      <SiteBehavior bodyClass={page.bodyClass} scripts={page.scripts} inline={page.inline} />
    </>
  );
}
