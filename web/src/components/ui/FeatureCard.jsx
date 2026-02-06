import { Box, Typography } from "@mui/material";

/**
 * 単一責任: アイコン+タイトル+説明のカード表示のみ（SRP）
 * オープン・クローズド: icon（React node）, title, description で拡張（OCP）
 */
export default function FeatureCard({
  icon,
  title,
  description,
  detail,
  sx = {},
}) {
  return (
    <Box
      sx={{
        bgcolor: "background.paper",
        border: "1px solid",
        borderColor: "rgba(212, 175, 55, 0.2)",
        p: 4,
        textAlign: "center",
        transition: "border-color 0.3s",
        "&:hover": {
          borderColor: "rgba(212, 175, 55, 0.4)",
        },
        ...sx,
      }}
    >
      {icon != null && (
        <Box
          sx={{
            width: 64,
            height: 64,
            borderRadius: "50%",
            bgcolor: "rgba(212, 175, 55, 0.1)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            mx: "auto",
            mb: 2,
            color: "primary.main",
          }}
        >
          {icon}
        </Box>
      )}
      <Typography
        variant="h6"
        sx={{
          color: "primary.main",
          letterSpacing: "0.08em",
          mb: 1.5,
        }}
      >
        {title}
      </Typography>
      <Typography variant="body2" sx={{ color: "text.secondary", mb: detail ? 1 : 0 }}>
        {description}
      </Typography>
      {detail && (
        <Typography variant="body2" sx={{ color: "text.secondary", fontSize: "0.875rem" }}>
          {detail}
        </Typography>
      )}
    </Box>
  );
}
