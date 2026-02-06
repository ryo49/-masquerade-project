import { Box, Typography } from "@mui/material";

/**
 * インターフェース分離: タイトル用の最小プロップスのみ（ISP）
 * 単一責任: セクション見出しの表示のみ
 */
export default function SectionTitle({
  title,
  subtitle,
  align = "center",
  sx = {},
}) {
  return (
    <Box
      sx={{
        textAlign: align,
        mb: 8,
        maxWidth: 600,
        mx: align === "center" ? "auto" : undefined,
        ...sx,
      }}
    >
      <Box
        sx={{
          width: 96,
          height: 1,
          bgcolor: "primary.main",
          mx: align === "center" ? "auto" : 0,
          mb: 3,
        }}
      />
      <Typography
        component="h2"
        variant="h4"
        sx={{
          fontWeight: 700,
          color: "text.primary",
          letterSpacing: "0.1em",
          mb: subtitle ? 2 : 0,
          fontSize: { xs: "clamp(1.75rem, 5vw, 3rem)" },
        }}
      >
        {title}
      </Typography>
      {subtitle && (
        <Typography
          variant="body1"
          sx={{
            color: "text.secondary",
            letterSpacing: "0.02em",
          }}
        >
          {subtitle}
        </Typography>
      )}
    </Box>
  );
}
