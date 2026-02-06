import { useState } from "react";
import { Box, Typography, IconButton, useMediaQuery, useTheme } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import { Container, NavLink } from "./ui";

const NAV_ITEMS = [
  { href: "#", label: "HOME" },
  { href: "#concept", label: "CONCEPT" },
  { href: "#system", label: "SYSTEM" },
  { href: "#access", label: "ACCESS" },
  { href: "#recruit", label: "RECRUIT" },
];

const RESERVATION_PHONE = "0761-20-2022";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const theme = useTheme();
  const isDesktop = useMediaQuery(theme.breakpoints.up("lg"));

  return (
    <Box
      component="header"
      sx={{
        position: "sticky",
        top: 0,
        zIndex: 50,
        bgcolor: "background.default",
        backdropFilter: "blur(12px)",
        borderBottom: "1px solid",
        borderColor: "rgba(212, 175, 55, 0.2)",
      }}
    >
      <Container>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            height: 80,
          }}
        >
          <Box sx={{ flexShrink: 0 }}>
            <Typography
              component="div"
              sx={{
                fontFamily: "inherit",
                fontWeight: 700,
                fontSize: 24,
                color: "primary.main",
                letterSpacing: "0.1em",
              }}
            >
              MASQUERADE
            </Typography>
            <Typography
              component="div"
              sx={{
                fontSize: 10,
                color: "text.secondary",
                letterSpacing: "0.2em",
                mt: 0.5,
              }}
            >
              KOMATSU
            </Typography>
          </Box>

          <Box
            component="nav"
            sx={{
              display: { xs: "none", lg: "flex" },
              gap: 6,
            }}
          >
            {NAV_ITEMS.map((item) => (
              <NavLink key={item.label} href={item.href} label={item.label} />
            ))}
          </Box>

          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            <Box
              sx={{
                display: mobileMenuOpen ? "none" : { xs: "none", md: "block" },
              }}
            >
              <Typography variant="caption" sx={{ color: "primary.main", display: "block" }}>
                RESERVATION
              </Typography>
              <Typography variant="body1" sx={{ fontWeight: 700, color: "text.primary" }}>
                {RESERVATION_PHONE}
              </Typography>
            </Box>

            <IconButton
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              sx={{
                display: { lg: "none" },
                color: "primary.main",
                "&:hover": { bgcolor: "rgba(255,255,255,0.05)" },
              }}
              aria-label={mobileMenuOpen ? "メニューを閉じる" : "メニューを開く"}
            >
              {mobileMenuOpen ? <CloseIcon /> : <MenuIcon />}
            </IconButton>
          </Box>
        </Box>
      </Container>

      {mobileMenuOpen && !isDesktop && (
        <Box
          sx={{
            position: "absolute",
            top: "100%",
            left: 0,
            right: 0,
            bgcolor: "rgba(0,0,0,0.98)",
            backdropFilter: "blur(12px)",
            borderBottom: "1px solid",
            borderColor: "rgba(212, 175, 55, 0.2)",
          }}
        >
          <Container sx={{ py: 4 }}>
            <Box component="nav" sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.label}
                  href={item.href}
                  label={item.label}
                  onClick={() => setMobileMenuOpen(false)}
                />
              ))}
              <Box sx={{ pt: 4, borderTop: "1px solid", borderColor: "rgba(212, 175, 55, 0.2)" }}>
                <Typography variant="caption" sx={{ color: "primary.main" }}>
                  RESERVATION
                </Typography>
                <Typography variant="body1" sx={{ fontWeight: 700, color: "text.primary" }}>
                  {RESERVATION_PHONE}
                </Typography>
              </Box>
            </Box>
          </Container>
        </Box>
      )}
    </Box>
  );
}
