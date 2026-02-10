"use client";

import { ThemeProvider } from "@mui/material";
import { theme } from "@/theme";

/**
 * MUI ThemeProvider のクライアントラッパー
 * layout.jsx から使用（SSR 対応のため use client で分離）
 * ※ CssBaseline は既存の Tailwind と競合するため未使用。
 *    共通UIリファクタ後に必要に応じて追加可能。
 */
export default function ThemeWrapper({ children }) {
  return <ThemeProvider theme={theme}>{children}</ThemeProvider>;
}
