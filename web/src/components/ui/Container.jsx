import { Box } from "@mui/material";

/**
 * 単一責任: 最大幅と水平パディングのみを担当（SRP）
 * オープン・クローズド: sx で拡張可能、内部ロジックは変更不要（OCP）
 */
const containerSx = {
  maxWidth: 1280,
  mx: "auto",
  px: { xs: 3, md: 6, lg: 10 },
};

export default function Container({ children, sx = {}, ...rest }) {
  return (
    <Box sx={{ ...containerSx, ...sx }} {...rest}>
      {children}
    </Box>
  );
}
