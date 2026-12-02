"use client";

import { useEffect } from "react";

type Props = { bodyClass: string; scripts: string[]; inline: string[] };

// Theme scripts declare top-level classes; re-injecting them throws "already been declared".
const loaded = new Map<string, Promise<void>>();

function load(src: string) {
  if (!loaded.has(src)) loaded.set(src, inject(src));
  return loaded.get(src)!;
}

function inject(src: string) {
  return new Promise<void>((resolve) => {
    const s = document.createElement("script");
    s.src = src;
    s.onload = s.onerror = () => resolve();
    document.body.appendChild(s);
  });
}

// Runs the original theme JS (jQuery, Bootstrap, carousels, forms) in source order after hydration.
export function SiteBehavior({ bodyClass, scripts, inline }: Props) {
  useEffect(() => {
    document.body.className = bodyClass;
    let cancelled = false;
    (async () => {
      for (const src of ["/sites/vinfastsaigon/js/jquery.js", ...scripts]) await load(src);
      if (cancelled) return;
      for (const code of inline) {
        const s = document.createElement("script");
        s.text = code;
        document.body.appendChild(s);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [bodyClass, scripts, inline]);
  return null;
}
