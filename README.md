# ポートフォリオ

Astro 5 で構築した日英対応のポートフォリオサイトです。

## 開発

```sh
npm install
npm run dev
```

公開前の確認は次の2コマンドで行います。

```sh
npx astro check
npm run build
```

## 構成

- `src/contents/`: プロフィール、研究、開発、学歴、業務の Markdown データ
- `src/content.config.ts`: Markdown のスキーマ
- `src/lib/content.ts`: 表示用データへの変換と並び替え
- `src/components/`: 表示コンポーネント
- `src/pages/`: 公開ページと旧 URL のリダイレクト

コンテンツを追加するときは、既存の同種ファイルを複製し、フロントマターと日英本文を更新します。
