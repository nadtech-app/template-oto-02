import pages from "@/data/pages.json";

export type ContentNode = { type: string; text?: string; src?: string; alt?: string; href?: string; label?: string; children?: ContentNode[]; [key: string]: unknown };
export type SitePage = { path: string; title: string; description: string; image: string; type: string; sections: ContentNode[][]; body: string };
const all = pages as SitePage[];
export const allPages = () => all;
export const getPage = (path: string) => all.find((page) => page.path === path);
