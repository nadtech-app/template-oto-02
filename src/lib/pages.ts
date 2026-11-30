import fs from "node:fs";
import path from "node:path";

export type SitePage = {
  path: string;
  title: string;
  description: string;
  image: string;
  bodyClass: string;
  pageKey: string;
  html: string;
};

const DIR = path.join(process.cwd(), "src/data/pages");

export function allPages(): SitePage[] {
  return fs.readdirSync(DIR).map((f) => JSON.parse(fs.readFileSync(path.join(DIR, f), "utf8")));
}

export function getPage(slug: string[] = []): SitePage | undefined {
  const p = "/" + slug.map(decodeURIComponent).join("/");
  return allPages().find((x) => x.path === p);
}
