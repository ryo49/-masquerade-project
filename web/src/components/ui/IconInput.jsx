import { Box, InputBase } from "@mui/material";

/**
 * 単一責任: アイコン付き入力のレイアウトのみ（SRP）
 * 依存性逆転: 見た目は theme に依存、アイコンは props で注入
 */
const inputSx = {
  width: "100%",
  pl: 5,
  pr: 2,
  py: 1.5,
  bgcolor: "#0f0f0f",
  border: "1px solid",
  borderColor: "rgba(212, 175, 55, 0.3)",
  color: "text.primary",
  fontFamily: "inherit",
  "&:focus": {
    borderColor: "primary.main",
    outline: "none",
  },
  "&::placeholder": {
    color: "rgba(255,255,255,0.4)",
  },
};

export default function IconInput({
  icon: Icon,
  inputProps = {},
  sx = {},
  ...rest
}) {
  return (
    <Box sx={{ position: "relative", ...sx }} {...rest}>
      {Icon && (
        <Box
          sx={{
            position: "absolute",
            left: 2,
            top: "50%",
            transform: "translateY(-50%)",
            color: "rgba(255,255,255,0.4)",
            display: "flex",
            alignItems: "center",
          }}
        >
          <Icon sx={{ fontSize: 18 }} />
        </Box>
      )}
      <InputBase sx={inputSx} {...inputProps} />
    </Box>
  );
}
