import type { ElementType } from "react";
import type { ContentNode, SitePage } from "@/lib/pages";

function Node({ node }: { node: ContentNode }) {
  if (node.type === "text") return <>{node.text}</>;
  const kids = node.children?.map((child, i) => <Node key={i} node={child} />);
  if (node.type === "img") return node.src ? <img src={node.src} alt={node.alt ?? ""} loading="lazy" className="max-h-[460px] max-w-full rounded-xl object-contain" /> : null;
  if (node.type === "a") return <a href={node.href ?? "#"} className="font-medium text-blue-700 underline">{node.label || kids}</a>;
  if (["input", "select", "textarea", "button", "form", "iframe"].includes(node.type)) return null;
  const Tag = (node.type === "section" ? "div" : node.type) as ElementType;
  return <Tag className={node.type.startsWith("h") ? "mb-3 mt-6 text-xl font-semibold text-slate-900" : node.type === "p" ? "mb-3 leading-7" : node.type === "ul" || node.type === "ol" ? "mb-4 list-inside list-disc space-y-1" : undefined}>{kids}</Tag>;
}

export function ContentTree({ nodes }: { nodes: ContentNode[] }) {
  return <>{nodes.map((node, i) => <Node key={i} node={node} />)}</>;
}

export function PageHero({ page }: { page: SitePage }) {
  return <header className="bg-slate-100 px-5 py-10 text-center sm:py-14"><h1 className="mx-auto max-w-5xl text-3xl font-semibold text-slate-900 sm:text-4xl">{page.title}</h1><nav className="mt-4 text-sm text-slate-500"><a href="/">Trang chủ</a><span className="mx-2">/</span>{page.title}</nav></header>;
}

export function PageContent({ page }: { page: SitePage }) {
  if (page.path === "/") return <main>{page.sections.map((section, i) => <section key={i} className={i === 0 ? "" : "mx-auto max-w-7xl px-5 py-8 sm:px-8"}><ContentTree nodes={section} /></section>)}</main>;
  return <><PageHero page={page} /><main className="mx-auto max-w-7xl space-y-8 px-5 py-10 sm:px-8">
    {page.body && <article className="detail-content mx-auto max-w-4xl" dangerouslySetInnerHTML={{ __html: page.body }} />}
    {page.sections.map((section, i) => <section key={i} className="overflow-hidden rounded-2xl bg-white p-4 shadow-sm sm:p-7"><ContentTree nodes={section} /></section>)}
    {page.type === "contact" && <ContactForm />}
  </main></>;
}

function ContactForm() {
  return <form className="mx-auto grid max-w-2xl gap-4 rounded-2xl bg-slate-50 p-6" action="#"><h2 className="text-2xl font-semibold">Gửi yêu cầu tư vấn</h2><input required aria-label="Họ và tên" placeholder="Họ và tên" className="rounded-lg border p-3"/><input required type="tel" aria-label="Điện thoại" placeholder="Điện thoại" className="rounded-lg border p-3"/><textarea aria-label="Nội dung" placeholder="Nội dung cần tư vấn" className="rounded-lg border p-3"/><button className="rounded-lg bg-blue-700 px-5 py-3 font-semibold text-white">Gửi liên hệ</button></form>;
}
