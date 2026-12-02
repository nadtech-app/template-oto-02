import { getPage } from "@/lib/pages";
import { SiteBehavior } from "@/components/sites/vinfastsaigon/site-behavior";

export default function NotFound() {
  const page = getPage(["page-not-found"]);
  return (
    <>
      <div style={{ display: "contents" }} suppressHydrationWarning dangerouslySetInnerHTML={{ __html: page?.html ?? "" }} />
      {page && <SiteBehavior bodyClass={page.bodyClass} scripts={page.scripts} inline={page.inline} />}
    </>
  );
}
