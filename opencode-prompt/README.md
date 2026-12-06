# Kaito Sato — Engineer Portfolio Site

エンジニア個人の宣伝用ポートフォリオ・ランディングページです。  
フレームワークやビルドツールに依存せず、HTML / CSS / JavaScript だけで動きます。

## 起動方法

```bash
# このディレクトリで
python3 -m http.server 4173
```

ブラウザで <http://localhost:4173> を開いてください。

他にも:

```bash
npx serve -l 4173 .
# または
php -S localhost:4173
```

## 構成

```text
.
├── index.html              # ページ本体（コンテンツはここで編集）
├── assets/
│   ├── css/style.css       # スタイル・アニメーション
│   ├── js/main.js          # タブ / モーダル / スクロール演出など
│   └── favicon.svg
└── README.md
```

## 主な機能

- ダークテーマ + ライムアクセントのレスポンシブデザイン
- スクロール連動のフェードイン、数字カウントアップ、読了プログレス
- スキルカテゴリのタブ切り替え（キーボード操作対応）
- 実績カードからケーススタディを `<dialog>` で表示
- カスタムカーソル、マグネティックボタン、カードのスポットライト
- 東京時刻のライブ表示、メールアドレスのコピー機能
- `prefers-reduced-motion` 対応、フォーカスリング、スキップリンク

## カスタマイズ

- 名前・経歴・実績などの文言: `index.html`
- ケーススタディの内容: `assets/js/main.js` の `PROJECTS`
- 配色・フォント・余白: `assets/css/style.css` の `:root`
- メールアドレス: `index.html` 内の `hello@kaito-sato.dev`

※ 人物・実績・ドメインはデモ用のフィクションです。公開時はご自身の情報に差し替えてください。
