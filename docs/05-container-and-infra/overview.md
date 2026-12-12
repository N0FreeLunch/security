# コンテナ・インフラセキュリティ概要

Docker コンテナや Kubernetes、ホスト OS などのランタイム基盤におけるセキュリティ観点を整理します。

## 整理していくトピック

- コンテナイメージの最小化と脆弱性スキャン（今後追加）
- 非 root 実行と Linux Capabilities の制限（今後追加）
- Kubernetes RBAC・NetworkPolicy・Pod Security Standards（今後追加）

## コンテナ設計の基本原則

1. **イメージを小さく保つ**: Distroless や Alpine などの最小ベースイメージを使い、不要なシェルやパッケージを含めません。
2. **root で動かさない**: `USER` 指定で非特権ユーザーとしてプロセスを起動します。
3. **読み取り専用ルートファイルシステム**: 可能であればコンテナのルート FS を `readOnlyRootFilesystem: true` に設定し、改ざんを防ぎます。
