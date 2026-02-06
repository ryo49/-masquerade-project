import { createTheme } from "@mui/material/styles";

/** デザイントークン（DIP: コンポーネントはテーマに依存） */
export const designTokens = {
  palette: {
    primary: {
      main: "#d4af37",
      light: "#e5c968",
      dark: "#b8941f",
      contrastText: "#000000",
    },
    background: {
      default: "#000000",
      paper: "#1a1a1a",
      elevated: "#2a241a",
    },
    text: {
      primary: "#ffffff",
      secondary: "rgba(255, 255, 255, 0.7)",
      disabled: "rgba(255, 255, 255, 0.5)",
    },
  },
  typography: {
    fontFamily: '"Noto Serif JP", "Georgia", serif',
    h1: { fontWeight: 700, letterSpacing: "0.1em" },
    h2: { fontWeight: 700, letterSpacing: "0.1em" },
    body1: { letterSpacing: "0.02em" },
  },
};

const theme = createTheme({
  palette: {
    mode: "dark",
    primary: designTokens.palette.primary,
    background: {
      default: designTokens.palette.background.default,
      paper: designTokens.palette.background.paper,
    },
    text: designTokens.palette.text,
  },
  typography: designTokens.typography,
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: "none",
          letterSpacing: "0.1em",
          fontFamily: "inherit",
        },
      },
    },
    MuiLink: {
      styleOverrides: {
        root: {
          textDecoration: "none",
          "&:hover": { color: designTokens.palette.primary.main },
        },
      },
    },
  },
});

export default theme;
