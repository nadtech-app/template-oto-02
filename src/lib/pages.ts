import fs from "node:fs";
import path from "node:path";

export type SitePage = {
  route: string;
  title: string;
  description: string;
  bodyClass: string;
  html: string;
  scripts: string[];
  inline: string[];
};

const dir = path.join(process.cwd(), "src/data/pages");

export function allPages(): SitePage[] {
  return fs.readdirSync(dir).filter((f) => f.endsWith(".json")).map((f) => JSON.parse(fs.readFileSync(path.join(dir, f), "utf8")) as SitePage);
}

// Source URLs end in .html; JSON route stores them without the extension ("" = home).
export function getPage(slug: string[] = []): SitePage | undefined {
  const route = slug.join("/").replace(/\.html$/, "");
  return allPages().find((p) => p.route === route);
}
