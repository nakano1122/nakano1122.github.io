# CLAUDE.md

旧ポートフォリオ（https://nakano1122.github.io/）のリダイレクト専用リポジトリ。サイト本体は https://akatoki.dev/ に移転済み。

- `site/index.html` と `site/404.html`（同内容）が全 URL を https://akatoki.dev/ へ転送する
- `main` への push で `.github/workflows/deploy.yml` が `site/` を GitHub Pages に公開する（ビルドなし）
- 旧 Astro 版のソースは git 履歴にある
