# Security Handbook

クラウド・アプリケーション・データベース・開発プロセスにおけるセキュリティの知見を体系的に整理するための多言語ナレッジベース（日本語 / 한국어 / English）です。VitePress + GitHub Pages で公開可能な構成になっています。

## ディレクトリ構成

- `docs/` — VitePress で公開されるドキュメント本体（日本語がデフォルトルート `/`、韓国語は `/ko/`、英語は `/en/`）
  - `01-fundamentals/` — セキュリティ基礎（CIA・最小権限・多層防御・Zero Trust）
  - `02-cloud/` — クラウドセキュリティ（IAM・ネットワーク・ストレージ・IaC）
  - `03-application/` — アプリケーションセキュリティ（認証/認可・入力検証・API・フロントエンド）
  - `04-database/` — データベースセキュリティ（アクセス制御・暗号化・マスキング・監査）
  - `05-container-and-infra/` — コンテナ・インフラセキュリティ（Docker・Kubernetes・OS ハードニング）
  - `06-cicd-and-supply-chain/` — CI/CD・サプライチェーンセキュリティ（シークレット・SAST/DAST・依存関係）
  - `07-development-perspectives/` — 開発プロセス・設計観点（脅威モデリング・コードレビュー・ログ/監視）
  - `08-checklists/` — 実務で使うチェックリスト
  - `ko/` — 韓国語版ドキュメント
  - `en/` — 英語版ドキュメント
- `scripts/check-i18n.mjs` — `ja` / `ko` / `en` 間の未翻訳ファイルを検出し `i18n-todo.md` に出力するスクリプト
- `templates/` — 新規記事作成用のテンプレート（ビルド対象外）
- `.github/workflows/deploy.yml` — `main` ブランチへの push 時に GitHub Pages へ自動デプロイ

## 多言語運用（AI 自動翻訳ワークフロー）

1. いずれかの言語（例：日本語 `docs/02-cloud/...`）で新しい記事を作成します。
2. ビルドまたはチェックスクリプトを実行します：
   ```bash
   pnpm i18n:check   # 未翻訳ファイル一覧を i18n-todo.md に出力
   pnpm i18n:stub    # 未翻訳言語用のプレースホルダ(.md)を自動生成したい場合
   ```
3. `i18n-todo.md` が出力されるので、AI に「`i18n-todo.md` をもとに未翻訳ファイルを埋めて」と指示するだけで他言語版を作成できます。

## ローカルでの確認方法

```bash
pnpm install
pnpm docs:dev
```

ビルド確認（同時に `i18n:check` も実行されます）：

```bash
pnpm docs:build
```

## GitHub Pages 公開設定

1. リポジトリの **Settings > Pages > Build and deployment > Source** を **GitHub Actions** に設定します。
2. リポジトリ名が `security` 以外の場合は、`docs/.vitepress/config.mts` の `base` を `'/<repo-name>/'` に変更してください。
