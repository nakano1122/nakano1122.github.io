# CLAUDE.md

中野暁登のポートフォリオサイト（https://nakano1122.github.io/）。Astro 5 製で日英に対応し、`main` への push で GitHub Pages にデプロイされる（`.github/workflows/deploy.yml`）。

## ゴール

機械学習エンジニアとしての就職活動に使うポートフォリオ。次の2点を最優先する。

- **洗練されたデザイン**: AI 生成っぽくない、プロのデザイナーが作ったような落ち着いた UI
- **最適な動線**: 採用担当・面接官が、研究・業務実績・スキル・連絡先へ最短で到達できる

## ユーザについて

- 機械学習エンジニアとして就職活動中の大学院生
- 外部ライブラリ（Astro など Web 系）の知識は少ない → 説明やコードコメントは平易な言葉で書く

## 作業原則

- Claude が実装まで担当し、ユーザはレビューと判断を担う
- 外部ライブラリ（Astro 標準機能や `package.json` 記載のもの）の機能を積極的に使い、自前実装を増やさない
- 局所的なパッチではなく、既存実装を含めて全体として最もシンプルになるように直す
- コード探索の前に「何が分かれば説明・実装できるか」を決め、少ない探索回数で済ませる
- 実績・数値・URL などの事実は推測で書かない。不明ならユーザに確認する

## ツールの使い方

- ファイルの探索・読み書きは専用ツール（Glob / Grep / Read / Edit / Write）を優先する
- Bash の Linux コマンド（`cat`、`find`、`grep` など）は代替手段とし、ディレクトリ作成・移動・コピー、`npm` / `git` など専用ツールでできない操作に使う
- `.env` 系ファイルは読まない。`sudo` は使わない

## コマンド

```sh
npm run dev        # 開発サーバー
npx astro check    # 型・テンプレートチェック
npm run build      # 本番ビルド
```

コードを変更したら、完了報告の前に `npx astro check` と `npm run build` を必ず実行する。

## 構成

- `src/contents/`: プロフィール・研究・論文・開発・学歴・業務・趣味の Markdown データ
- `src/content.config.ts`: コンテンツのスキーマ（Zod）
- `src/lib/content.ts`: 表示用データへの変換と並び替え
- `src/components/`: 表示コンポーネント。デザインの正は `Layout.astro` のトークン（`--color-*` / `--space-*` / `--font-*` / `--transition-*`）
- `src/pages/`: 公開ページ（`[lang]/` が英語版）と旧 URL のリダイレクト
- `src/i18n/routing.ts`: 日英のパス変換
- `src/plugins/remark-bilingual.mjs`: Markdown 本文を `<!-- lang:en -->` で日英に分割

日英の表示は `lang-ja` / `lang-en` クラスと `data-lang` 属性で切り替える。日本語が既定（`/`）で、英語は `/en/`。

## Skills

| skill | 使う場面 |
|---|---|
| `portfolio-ui` | UI・レイアウト・動線の設計と実装、表示確認 |
| `portfolio-content` | `src/contents/` のコンテンツ追加・書き直し |
| `seo-a11y-audit` | SEO・構造化データ・アクセシビリティの監査と改善 |

変更後の読み取り専用レビューには `seo-a11y-reviewer` サブエージェントを使う。
