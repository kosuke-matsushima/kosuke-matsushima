# kosuke-matsushima.com

現代芸術家 松島宏佑 のポートフォリオサイト。STUDIO から Next.js + Tailwind CSS に移行。

## 技術構成

- **フレームワーク**: Next.js 14 (App Router)
- **スタイリング**: Tailwind CSS 3
- **言語**: TypeScript
- **フォント**: Noto Serif JP, EB Garamond, Lato, Noto Sans JP (Google Fonts)

## 起動方法

```bash
npm install
npm run dev
```

http://localhost:3000 でアクセス可能。

## ページ構成

| パス | 内容 |
|------|------|
| `/` | トップページ（ヒーロー + プロフィール + プロジェクト + エッセイ + お知らせ） |
| `/about` | プロフィール詳細 |
| `/works` | プロジェクト一覧 |
| `/works/[slug]` | 個別作品ページ |
| `/column` | エッセイ一覧 |
| `/column/[slug]` | エッセイ個別 |
| `/news` | お知らせ一覧 |
| `/news/[slug]` | お知らせ個別 |
| `/contact` | お問い合わせ |
| `/privacy-policy` | プライバシーポリシー |

## 実装済み機能

- ヒーローセクション（縦書きテキスト + grayscale背景画像）
- ハンバーガーメニュー（3本線、hover時に幅が揃うアニメーション）
- モバイルメニュー（フルスクリーンモーダル）
- セクションヘッダー（手書き数字画像 + テキスト + 横線）
- スクロール出現アニメーション（Intersection Observer）
- プロジェクトカード（grayscale → sepia hover）
- エッセイカード（カテゴリタグ付き）
- フッター（暖灰背景 + ナビリンク4列）
- レスポンシブ対応（480px / 768px ブレークポイント）

## 今後の拡張

- CMS連携（microCMS / Newt）
- 各作品・エッセイの詳細コンテンツ充実
- お問い合わせフォーム実装
