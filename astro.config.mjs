// @ts-check
import { defineConfig } from "astro/config";

import icon from "astro-icon";

import sitemap from "@astrojs/sitemap";
import { execFileSync } from "node:child_process";

import remarkBilingual from "./src/plugins/remark-bilingual.mjs";

const site = "https://nakano1122.github.io/";

/** @param {string} pathname */
function sourcePathsFor(pathname) {
  const localizedPath = pathname.replace(/^\/(?:ja|en)(?=\/|$)/, "") || "/";
  const routePath = localizedPath.replace(/\/$/, "") || "/";

  if (routePath === "/") return ["src/pages/[...lang].astro", "src/contents"];
  if (routePath === "/academic") return ["src/pages/[lang]/academic.astro", "src/contents/academic"];
  if (routePath === "/projects") return ["src/pages/[lang]/projects.astro", "src/contents/projects"];
  if (routePath === "/work") return ["src/pages/[lang]/work.astro", "src/contents/work"];
  if (routePath.startsWith("/research/")) return ["src/pages/[lang]/research/[id].astro", "src/contents/academic"];
  if (routePath.startsWith("/development/")) {
    return ["src/pages/[lang]/development/[id].astro", "src/contents/academic", "src/contents/projects"];
  }

  return [];
}

// https://astro.build/config
export default defineConfig({
  site,
  markdown: {
    remarkPlugins: [remarkBilingual],
  },
  integrations: [
    icon({
      include: {
        mdi: ["weather-sunny", "weather-night", "email-outline", "github", "open-in-new", "at", "menu", "close"],
      },
    }),
    sitemap({
      filter(page) {
        const pathname = new URL(page, site).pathname;
        return (
          pathname === "/" ||
          /^\/en\/?$/.test(pathname) ||
          /^\/(?:ja|en)\/(?:academic|projects|work)\/?$/.test(pathname) ||
          /^\/(?:ja|en)\/(?:research|development)\/[^/]+\/?$/.test(pathname)
        );
      },
      namespaces: {
        news: false,
        video: false,
        image: false,
        xhtml: false,
      },
      serialize(item) {
        try {
          const sourcePaths = sourcePathsFor(new URL(item.url).pathname);
          const lastmod = sourcePaths.length
            ? execFileSync("git", ["log", "-1", "--format=%cI", "--", ...sourcePaths], { encoding: "utf-8" }).trim()
            : "";
          item.lastmod = lastmod || new Date().toISOString();
        } catch {
          item.lastmod = new Date().toISOString();
        }
        return item;
      },
    }),
  ],
});
