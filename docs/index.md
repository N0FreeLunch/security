---
layout: home

hero:
  name: "Security Handbook"
  text: "テーマ別セキュリティ\nナレッジベース"
  tagline: "クラウド・アプリ・DB・インフラ・CI/CD・開発プロセスまで、実務で使えるセキュリティの観点をテーマ別に整理"
  actions:
    - theme: brand
      text: 基本原則から読む
      link: /01-fundamentals/principles
    - theme: alt
      text: PR レビューチェックリスト
      link: /08-checklists/pr-review

features:
  - title: 01. セキュリティ基礎
    details: CIA、最小権限の原則、多層防御、Zero Trust など、すべてのテーマに共通する判断軸を整理します。
    link: /01-fundamentals/principles
  - title: 02. クラウド
    details: IAM・ネットワーク・ストレージ・IaC など、クラウド基盤を安全に構築・運用するための設計指針をまとめます。
    link: /02-cloud/overview
  - title: 03. アプリケーション
    details: 認証・認可（OAuth2 / OIDC / JWT）、入力検証、API・フロントエンドの防御策など、実装レベルの対策を網羅します。
    link: /03-application/overview
  - title: 04. データベース
    details: DB 接続の最小権限化、保存時・通信時の暗号化、マスキング、SQL インジェクション対策を整理します。
    link: /04-database/overview
  - title: 05. コンテナ・インフラ
    details: コンテナイメージの最小化、非 root 実行、Kubernetes RBAC・NetworkPolicy などのランタイム防御をまとめます。
    link: /05-container-and-infra/overview
  - title: 06. CI/CD・サプライチェーン
    details: シークレット管理、SAST/DAST、依存関係スキャン、GitHub Actions の安全な運用方法を整理します。
    link: /06-cicd-and-supply-chain/overview
  - title: 07. 開発プロセス・設計観点
    details: 脅威モデリング、セキュアコードレビュー、ログ・監視設計など、開発ライフサイクル全体で意識すべき観点をまとめます。
    link: /07-development-perspectives/overview
  - title: 08. 実務チェックリスト
    details: PR レビュー、DB 設計、リリース前確認など、日々の開発でそのまま使えるチェックリストを提供します。
    link: /08-checklists/pr-review
---
