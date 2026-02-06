# 共通UIコンポーネント（SOLID原則）

## 設計方針

### 単一責任の原則（SRP）
- **Container**: 最大幅と水平パディングのみ担当
- **Section**: セクションのラッパー（id・背景・余白）のみ
- **SectionTitle**: セクション見出しの表示のみ
- **NavLink**: 1つのナビリンクの表示とホバー効果のみ
- **FeatureCard**: アイコン・タイトル・説明のカード表示のみ

### オープン・クローズドの原則（OCP）
- **Section**: `variant`（default / gradient / gradientAlt）で拡張。新しい背景は variant 追加で対応
- **Button**: `variant`（primary / secondary / outlined）で拡張。新しいスタイルは variant 追加で対応
- **FeatureCard**: `icon` に React ノードを渡して任意のアイコンを表示可能

### リスコフの置換の原則（LSP）
- **Button**: `primary` / `secondary` / `outlined` は同じ props（children, onClick, disabled 等）で置換可能

### インターフェース分離の原則（ISP）
- **SectionTitle**: `title`, `subtitle`, `align` のみ。不要な props を持たない
- **NavLink**: `href`, `label`, `onClick` のみ

### 依存性逆転の原則（DIP）
- 色・余白・フォントは **テーマ**（`src/theme/index.js`）に集約
- コンポーネントは `theme.palette.primary.main` 等を参照し、ハードコードされた色を持たない

## 使い方

```jsx
import { Container, Section, SectionTitle, Button, NavLink, FeatureCard } from "@/components/ui";

<Section id="example" variant="gradient">
  <Container>
    <SectionTitle title="EXAMPLE" subtitle="サブタイトル" />
    <Button variant="primary">送信</Button>
  </Container>
</Section>
```

## MUI との関係

- 基盤として `@mui/material` の Box, Typography, Button, Link 等を利用
- テーマは `createTheme` で定義し、`ThemeProvider`（layout.jsx）でアプリ全体に適用
