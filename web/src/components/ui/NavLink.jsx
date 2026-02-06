import { Link as MuiLink, Box } from "@mui/material";

/**
 * インターフェース分離: ナビ用の最小プロップス（href, label）のみ（ISP）
 * 単一責任: 1つのナビリンクの表示とホバー効果のみ
 */
export default function NavLink({ href, label, onClick, ...rest }) {
  return (
    <MuiLink
      href={href}
      onClick={onClick}
      {...rest}
      sx={{
        fontFamily: "inherit",
        fontSize: 14,
        color: "text.primary",
        letterSpacing: "0.1em",
        position: "relative",
        "&::after": {
          content: '""',
          position: "absolute",
          bottom: -4,
          left: 0,
          width: 0,
          height: 1,
          bgcolor: "primary.main",
          transition: "width 0.3s ease",
        },
        "&:hover": {
          color: "primary.main",
        },
        "&:hover::after": {
          width: "100%",
        },
      }}
    >
      {label}
    </MuiLink>
  );
}
