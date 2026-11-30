import type { NextConfig } from "next";
const nextConfig: NextConfig = {
  output: "standalone",
  async rewrites() { return { beforeFiles: [{ source: "/author/:slug.html", destination: "/author/:slug" }, { source: "/:slug.html", destination: "/:slug" }] }; },
};
export default nextConfig;
