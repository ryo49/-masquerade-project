import { Box } from "@mui/material";

/**
 * 単一責任: セクションのラッパー（id, 背景, 余白）のみ（SRP）
 * オープン・クローズド: variant で拡張、children で内容は注入（OCP）
 */
const variants = {
  default: {
    py: 10,
    bgcolor: "background.default",
  },
  gradient: {
    py: 10,
    background: "linear-gradient(to bottom, #000000, #1a1a1a)",
  },
  gradientAlt: {
    py: 10,
    background: "linear-gradient(to bottom, #1a1a1a, #000000)",
  },
};

export default function Section({
  id,
  children,
  variant = "default",
  sx = {},
  component = "section",
  ...rest
}) {
  const variantStyles = variants[variant] ?? variants.default;
  return (
    <Box
      component={component}
      id={id}
      sx={{ ...variantStyles, ...sx }}
      {...rest}
    >
      {children}
    </Box>
  );
}
