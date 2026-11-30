import { getPage } from "@/lib/pages";

export default function NotFound() {
  const page = getPage(["page-not-found.html"]);
  return <div className="site-content" dangerouslySetInnerHTML={{ __html: page?.html ?? "" }} />;
}
