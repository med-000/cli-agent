# CLI エージェントの作例

エンジニアの個人ポートフォリオサイトを題材にした、3 つの作例をまとめたリポジトリです。それぞれローカルで開いて、デザインや実装を見比べられます。

## 公開デモ

- [agy-prompt](https://med-000.github.io/cli-agent/agy-prompt/)（問い合わせフォームは入力確認まで）
- [codex-prompt](https://med-000.github.io/cli-agent/codex-prompt/)
- [opencode-prompt](https://med-000.github.io/cli-agent/opencode-prompt/)

## ローカルで見る

リポジトリのルートで、見たい作例のコマンドを実行します。

- [`agy-prompt`](agy-prompt/) — `node agy-prompt/server.mjs` を実行し、ターミナルに表示された URL を開きます（既定は `http://localhost:3000`）。
- [`codex-prompt`](codex-prompt/) — `node codex-prompt/server.mjs` を実行し、`http://127.0.0.1:8000` を開きます。
- [`opencode-prompt`](opencode-prompt/) — `python3 -m http.server 4173 --directory opencode-prompt` を実行し、`http://localhost:4173` を開きます。詳細は [作例の README](opencode-prompt/README.md) を参照してください。
