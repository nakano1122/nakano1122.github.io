// @ts-check
import { defineConfig } from "astro/config";

import icon from "astro-icon";

import sitemap from "@astrojs/sitemap";
import { execFileSync } from "node:child_process";

import remarkBilingual from "./src/plugins/remark-bilingual.mjs";

// https://astro.build/config
export default defineConfig({
  site: "https://nakano1122.github.io/",
  markdown: {
    remarkPlugins: [remarkBilingual],
  },
  integrations: [icon({
    include: {
      mdi: ['weather-sunny', 'weather-night', 'email-outline', 'github', 'open-in-new', 'close', 'at', 'translate', 'file-document-outline', 'arrow-right', 'arrow-left', 'chevron-down', 'chevron-left', 'chevron-right'],
    },
	}), sitemap({
		// Index Japanese TOP at /, English TOP at /en, and locale-prefixed lower pages.
		filter(page) {
			const pathname = new URL(page, 'https://nakano1122.github.io').pathname;
			return pathname === '/' || /^\/en\/?$/.test(pathname) || /^\/(?:ja|en)\/.+/.test(pathname);
		},
    // 未使用のnamespaceを除外してファイルサイズを削減
    namespaces: {
      news: false,
      video: false,
      image: false,
      xhtml: false,
    },
    // 最終更新日を追加
    serialize(item) {
      try {
				const pathname = new URL(item.url).pathname;
				const localizedPath = pathname.replace(/^\/(?:ja|en)(?=\/|$)/, '') || '/';
				const routePath = localizedPath.replace(/\/$/, '') || '/';
				const sourcePaths = routePath === '/'
					? ['src/pages/[...lang].astro', 'src/contents']
					: routePath === '/profile'
						? ['src/pages/[lang]/profile.astro', 'src/contents/profile.md']
						: routePath === '/academic'
							? ['src/pages/[lang]/academic.astro', 'src/contents/academic']
							: routePath === '/projects'
								? ['src/pages/[lang]/projects.astro', 'src/contents/projects']
								: routePath === '/work'
									? ['src/pages/[lang]/work.astro', 'src/contents/work']
								: routePath.startsWith('/research/')
									? ['src/pages/[lang]/research/[id].astro', 'src/contents/academic']
									: routePath.startsWith('/development/')
										? ['src/pages/[lang]/development/[id].astro', 'src/contents/academic', 'src/contents/projects']
										: [];
        const lastmod = sourcePaths.length > 0
					? execFileSync('git', ['log', '-1', '--format=%cI', '--', ...sourcePaths], { encoding: 'utf-8' }).trim()
					: '';
        if (lastmod) {
          item.lastmod = lastmod;
				} else {
					item.lastmod = new Date().toISOString();
        }
      } catch {
        // fallback: use current date
        item.lastmod = new Date().toISOString();
      }
      return item;
    },
  })],
});
