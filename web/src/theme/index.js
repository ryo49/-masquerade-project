import { createTheme } from "@mui/material/styles";

/**
 * デザイントークン（DIP: 色・余白を一箇所に集約）
 */
const designTokens = {
  palette: {
    primary: {
      main: "#d4af37", // ゴールド
    },
    secondary: {
      main: "rgba(212, 175, 55, 0.8)",
    },
    background: {
      default: "#000000",
      paper: "#0a0a0a",
    },
    text: {
      primary: "#ffffff",
      secondary: "rgba(255, 255, 255, 0.7)",
      disabled: "rgba(255, 255, 255, 0.5)",
    },
  },
  typography: {
    fontFamily: [
      "serif",
      "Georgia",
      "Cambria",
      "Times New Roman",
      "Times",
      "sans-serif",
    ].join(","),
    h1: { fontWeight: 700 },
    h2: { fontWeight: 700 },
    h3: { fontWeight: 600 },
    body1: { fontSize: "1rem" },
    body2: { fontSize: "0.875rem" },
  },
  shape: {
    borderRadius: 0,
  },
};

/**
 * MUI コンポーネントのオーバーライド（OCP: 既存コードを触らず見た目を統一）
 */
const componentsOverrides = {
  MuiButton: {
    defaultProps: {
      disableElevation: true,
    },
    styleOverrides: {
      root: {
        textTransform: "none",
        fontWeight: 600,
      },
      contained: {
        "&:hover": {
          backgroundColor: "rgba(212, 175, 55, 0.9)",
        },
      },
      outlined: {
        borderColor: designTokens.palette.primary.main,
        color: designTokens.palette.primary.main,
        "&:hover": {
          borderColor: "rgba(212, 175, 55, 0.9)",
          backgroundColor: "rgba(212, 175, 55, 0.08)",
        },
      },
    },
  },
  MuiLink: {
    styleOverrides: {
      root: {
        "&:hover": {
          color: designTokens.palette.primary.main,
        },
      },
    },
  },
};

/**
 * MUI テーマ（createTheme で DIP を適用）
 */
const theme = createTheme({
  palette: designTokens.palette,
  typography: designTokens.typography,
  shape: designTokens.shape,
  components: componentsOverrides,
});

export { designTokens, theme };
export default theme;
