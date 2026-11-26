---
name: portfolio-content
description: src/contents/ のポートフォリオコンテンツ（研究・論文・受賞・発表・開発・業務・趣味・プロフィール）を追加・更新し、ML エンジニア就活向けに日英で書き直す。実績の追加、文章の改善、Markdown フロントマターの編集のときに使う。
---

# ポートフォリオコンテンツの追加・改善

## コンテンツの置き場所とスキーマ

スキーマの正は `src/content.config.ts`。追加するときは、同じ種類の既存ファイルを複製して雛形にする。

| 種類 | パス | 雛形の例 |
|---|---|---|
| プロフィール | `src/contents/profile.md` | — |
| 学歴 | `src/contents/academic/<大学>/index.md` | `academic/university-of-tsukuba/index.md` |
| 研究 | `src/contents/academic/<大学>/<研究室>/<テーマ>/research.md` | `shoji-lab/museum-viewing/research.md` |
| 論文 | `.../<テーマ>/papers/<学会-年-slug>.md`（`researchId` で研究に紐付け） | `museum-viewing/papers/deim-2025-question-based-viewing.md` |
| 受賞 | `.../awards/*.md` | `museum-viewing/awards/deim-2025-presentation.md` |
| 発表 | `.../announcements/*.md` | `kasys/announcements/ir_reading_2026_spring.md` |
| 研究内の開発 | `.../<テーマ>/project.md`（`area: academic`） | `shoji-lab/museum-catalog-chatbot/project.md` |
| 個人開発 | `src/contents/projects/app-development/*.md`（`area: app-development`） | `account-sharing-app.md` |
| 業務 | `src/contents/work/*.md` | `work/wantedly.md` |
| 趣味 | `src/contents/hobbies/<カテゴリ>/*.md`（`date` か `yearMonth` のどちらか一方） | `hobbies/technical-writing/zenn-polars.md` |

## 日英の書き方

- フロントマターは `{ ja, en }` オブジェクト形式か、`*_ja` / `*_en` 形式のどちらか。種類ごとに既存ファイルの形式に合わせる
- Markdown 本文は日本語 → `<!-- lang:en -->` → 英語の順に書く（`src/plugins/remark-bilingual.mjs` が分割する）
- 英語は日本語の直訳ではなく、自然な英語にする

## ML エンジニア就活向けの文章

- 「課題 → 手法 → 成果 → 技術スタック」の順で簡潔に書く
- 成果は数値・評価指標・採択や受賞など、確認できる事実で示す
- 自分の担当範囲（役割・チーム規模）を明確にする
- 実績・数値・URL・日付は推測で書かない。足りない情報はユーザに確認する

## 確認

1. `npx astro check` と `npm run build` でスキーマエラーがないか確認する
2. 必要に応じて、追加したページを日英両方で開いて表示を確認する
