# Claude Code Neon Quest

Claude Codeを安全に学ぶ、完全無料の静的ブラウザ学習RPGです。疑似ターミナル、4択クイズ、章末バトル、復習を通じて、会社でClaude Codeを使う前の基礎を練習できます。

## 学習の流れ

全9章の模型端末演習は、最初に「任務ブリーフィング」で概念、判断ポイント、業務例、危険な誤解を学び、次に安全な仮想端末で試します。端末から解説へ戻ることもできます。

各章のReview 8問は、回答前に学んだ8件の学習テーマへ一対一で接続されています。章末バトルでは同じ知識を現場シナリオへ置き換えて判断します。教材はClaude Codeの現行公式資料を出典として同梱し、外部AIや実PCの操作は行いません。

## 技術

- Next.js static export
- React
- TypeScript
- Tailwind CSS
- Vitest
- Playwright
- GitHub Pages

## ローカル開発

開発コマンドはDocker内で実行します。

```bash
docker compose build
docker compose up app
```

開発サーバーは http://localhost:3000 で起動します。

## 検証

```bash
docker compose run --rm app npm run verify
```

`verify` は型チェック、lint、unit test、教材データ検証、静的ビルド、Playwright E2Eを実行します。

## 公開

GitHub PagesのSourceをGitHub Actionsに設定し、`main` ブランチへpushすると `.github/workflows/pages.yml` が `out/` を公開します。

リポジトリPagesでは `GITHUB_PAGES=true` と `GITHUB_REPOSITORY` から `basePath` を自動設定します。
