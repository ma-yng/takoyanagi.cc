# takoyanagi.cc

たこやなぎの個人サイト（ブログ・About）のソースコードです。

## 技術構成と選定理由

- **Astro（静的サイト）**：記事中心のサイトなので、ビルド時に HTML を作る静的サイトにしています。表示だけの部品はすべてビルド時に HTML にし、ブラウザへは JavaScript を送りません（例外はアクセス解析のスクリプトのみ）。
- **Markdown（Content Collections）**：記事は Markdown で書き、リポジトリで管理します。CMS は使いません。
- **素の CSS とデザイントークン**：デザインが確定していて、部品も表示だけなので、UI ライブラリは入れずに CSS カスタムプロパティで色・角丸・余白をまとめています。
- **Cloudflare Workers（静的アセット配信）**：ビルド結果をそのまま配信します。サーバー側のコードやデータベースはありません。
- **外部記事の集約**：Zenn と note の記事は、ビルド時に RSS から取得して一覧に混ぜ、元記事へリンクします。

## 必要なもの

- Node.js 24 以上（`.node-version` 参照）

## ローカルでの起動

```bash
npm install
npm run dev
```

## コマンド

| コマンド            | 内容                                   |
| ------------------- | -------------------------------------- |
| `npm run dev`       | 開発サーバーを起動                     |
| `npm run build`     | `dist/` に静的サイトを出力             |
| `npm run preview`   | ビルド結果をローカルで確認             |
| `npm run lint`      | Biome による lint とフォーマットの確認 |
| `npm run format`    | Biome でフォーマット                   |
| `npm run typecheck` | `astro check` による型チェック         |
| `npm run test`      | Vitest によるテスト                    |

## テストと CI の方針

- テスト駆動で開発します。RSS の解析や一覧の並べ替えなどのロジックは Astro に依存しない関数にし、Vitest でテストします。
- プルリクエストごとに lint・型チェック・テスト・ビルド・Lighthouse CI を実行し、すべて通ったものだけを main にマージします。main へのマージで本番に反映します。

## 権利表記

© たこやなぎ All rights reserved.
コードと記事の両方に適用されます。オープンソースライセンスは付与していません。
