# 共通UIコンポーネント

SOLID原則に基づいた再利用可能なUIコンポーネント集。フェーズ4で Header や各 Section から利用する。

## インポート

```js
import { Container, Section, SectionTitle, NavLink, Button, FeatureCard, IconInput } from '@/components/ui';
```

## コンポーネント一覧と SOLID 対応

| コンポーネント | 責務（SRP） | 主な props | 備考 |
|----------------|-------------|------------|------|
| **Container** | 最大幅・水平パディングの制御のみ | `children`, `sx` | 最大幅 1280px、`sx` で拡張（OCP） |
| **Section** | セクションの id・背景・余白のラッパーのみ | `id`, `variant`, `children` | variant: `default` / `gradient` / `gradientAlt`（OCP） |
| **SectionTitle** | 見出し＋サブタイトル＋区切り線の表示のみ | `title`, `subtitle`, `align` | 必要最小限の props（ISP） |
| **NavLink** | 1リンクの表示とホバー効果のみ | `href`, `label`, `onClick` | ヘッダー・フッターのナビ用（ISP） |
| **Button** | ボタン表示と variant 適用のみ | `variant`, `children` | variant: `primary` / `secondary` / `outlined`（LSP） |
| **FeatureCard** | アイコン＋タイトル＋説明のカード表示のみ | `icon`, `title`, `description` | icon に任意の React ノード（OCP） |
| **IconInput** | アイコン付き入力のレイアウトのみ | `icon`, `children` | children に TextField 等を渡す |

## 実装方針

共通UIは **Tailwind ベース**（MUI に依存しない）。`className` でスタイル拡張可能。  
テーマは `src/theme/index.js` で定義済み。layout に ThemeProvider を置かないため、表示崩れを避ける目的で MUI の Box 等は使っていない。
