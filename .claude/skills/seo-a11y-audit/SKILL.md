---
name: seo-a11y-audit
description: このポートフォリオの SEO（title・description・canonical・hreflang・OGP・JSON-LD・サイトマップ）とアクセシビリティを監査・改善する。公開ページ、Layout.astro、astro.config.mjs、SEO 関連設定の変更時やレビュー依頼時に使う。
---

# SEO とアクセシビリティの監査

まず `src/components/Layout.astro`、各 `src/pages/**/*.astro`、`astro.config.mjs` を確認する。サイトの基準 URL は `https://nakano1122.github.io/`。サイトマップは `@astrojs/sitemap` が生成する。

SEO の仕様や推奨は変わることがあるため、Web 検索で最新情報を確認してから反映する。検索結果の要約だけで判断しない。Google Search Central、W3C、Schema.org、Open Graph などの一次情報を優先し、採用した根拠と確認日を最終報告に書く。

## 監査項目

1. 各ページの title・description・canonical・`og:url` がそのページを指し、互いに矛盾していないか。共有用（OGP / Twitter）の title・description が通常の meta と一致しているか
2. `hreflang`（ja / en / x-default）が日英の対応ページを正しく指しているか
3. `ProfilePage` / `Person` の JSON-LD が、公開済みのプロフィール情報と整合しているか。推測した肩書き・URL・SNS・実績は追加しない
4. `astro.config.mjs` のサイトマップ設定とページ URL が一致し、静的ページと動的詳細ページ（`research/[id]`、`development/[id]`）に到達できるか
5. `data-lang`、`lang-ja` / `lang-en`、HTML の `lang` 属性が日英切替時にも妥当か
6. 見出し階層、代替テキスト、キーボード操作、フォーカス表示、コントラスト

## 進め方

- レビューのみの依頼ではファイルを変更しない。問題・影響・修正対象のファイルを、優先度付きで報告する
- 修正する場合は、修正後に `npx astro check` と `npm run build` を実行する
- 検証していない SEO 効果を断定しない
