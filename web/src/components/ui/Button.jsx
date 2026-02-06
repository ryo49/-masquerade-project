import MuiButton from "@mui/material/Button";

/** LSP: 各 variant は同じ props で置換可能。OCP: variant 追加で拡張可能 */
const stylesByVariant = {
  primary: {
    bgcolor: "primary.main",
    color: "primary.contrastText",
    "&:hover": { bgcolor: "primary.dark" },
  },
  secondary: {
    border: "1px solid",
    borderColor: "primary.main",
    color: "primary.main",
    bgcolor: "transparent",
    "&:hover": {
      bgcolor: "primary.main",
      color: "primary.contrastText",
    },
  },
  outlined: {
    border: "1px solid",
    borderColor: "primary.main",
    color: "primary.main",
    bgcolor: "transparent",
    "&:hover": { bgcolor: "rgba(212, 175, 55, 0.1)" },
  },
};

export default function Button({ variant = "primary", children, sx = {}, ...rest }) {
  const variantStyle = stylesByVariant[variant] ?? stylesByVariant.primary;
  return (
    <MuiButton
      variant="contained"
      disableElevation
      sx={{
        ...variantStyle,
        ...(variant !== "primary" && { background: "transparent" }),
        ...sx,
      }}
      {...rest}
    >
      {children}
    </MuiButton>
  );
}
