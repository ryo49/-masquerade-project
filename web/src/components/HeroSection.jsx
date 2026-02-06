import { useState, useEffect } from "react";
import { Box, Typography } from "@mui/material";
import PhoneIcon from "@mui/icons-material/Phone";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import { Container, Button } from "./ui";

const BACKGROUND_IMAGES = [
  { url: "https://images.pexels.com/photos/1581384/pexels-photo-1581384.jpeg?auto=compress&cs=tinysrgb&w=1200", alt: "店内の雰囲気" },
  { url: "https://images.pexels.com/photos/2608517/pexels-photo-2608517.jpeg?auto=compress&cs=tinysrgb&w=1200", alt: "VIPルーム" },
  { url: "https://images.pexels.com/photos/274192/pexels-photo-274192.jpeg?auto=compress&cs=tinysrgb&w=1200", alt: "バーカウンター" },
  { url: "https://images.pexels.com/photos/1267320/pexels-photo-1267320.jpeg?auto=compress&cs=tinysrgb&w=1200", alt: "店舗外観" },
];

const INFO_ITEMS = [
  { icon: AccessTimeIcon, label: "OPEN", value: "20:00 - 0:00" },
  { icon: LocationOnIcon, label: "LOCATION", value: "小松市" },
  { icon: PhoneIcon, label: "TEL", value: "0761-20-2022" },
];

export default function HeroSection() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(
      () => setCurrentIndex((i) => (i === BACKGROUND_IMAGES.length - 1 ? 0 : i + 1)),
      5000
    );
    return () => clearInterval(id);
  }, []);

  return (
    <Box
      component="section"
      sx={{
        position: "relative",
        height: "100vh",
        display: "flex",
        alignItems: "center",
        overflow: "hidden",
      }}
    >
      {BACKGROUND_IMAGES.map((img, index) => (
        <Box
          key={index}
          sx={{
            position: "absolute",
            inset: 0,
            opacity: index === currentIndex ? 1 : 0,
            transition: "opacity 1s ease-in-out",
          }}
        >
          <img
            src={img.url}
            alt={img.alt}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        </Box>
      ))}
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          bgcolor: "rgba(0,0,0,0.7)",
          background: "linear-gradient(to right, rgba(0,0,0,0.8), rgba(0,0,0,0.4), transparent)",
        }}
      />
      <Box
        sx={{
          position: "absolute",
          top: "33%",
          right: "25%",
          width: 384,
          height: 384,
          borderRadius: "50%",
          bgcolor: "rgba(212, 175, 55, 0.1)",
          filter: "blur(80px)",
          animation: "pulse 2s ease-in-out infinite",
          "@keyframes pulse": { "0%, 100%": { opacity: 1 }, "50%": { opacity: 0.6 } },
        }}
      />

      <Container sx={{ position: "relative", width: "100%" }}>
        <Box sx={{ maxWidth: 600, mx: "auto", textAlign: "center" }}>
          <Box sx={{ mb: 4 }}>
            <Box
              sx={{
                width: 128,
                height: 128,
                mx: "auto",
                mb: 3,
                position: "relative",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                border: "2px solid",
                borderColor: "primary.main",
                borderRadius: "50%",
                "&::before": {
                  content: '""',
                  position: "absolute",
                  inset: 8,
                  border: "1px solid",
                  borderColor: "rgba(212, 175, 55, 0.5)",
                  borderRadius: "50%",
                },
              }}
            >
              <Typography sx={{ color: "primary.main", fontSize: 20, fontWeight: 700 }}>
                M
              </Typography>
            </Box>
          </Box>

          <Typography
            component="h1"
            sx={{
              fontWeight: 700,
              color: "text.primary",
              fontSize: "clamp(1.75rem, 6vw, 3.75rem)",
              letterSpacing: "0.1em",
              mb: 4,
            }}
          >
            MASQUERADE
          </Typography>

          <Box sx={{ mb: 4 }}>
            <Box sx={{ width: 64, height: 1, bgcolor: "primary.main", mx: "auto", mb: 3 }} />
            <Typography sx={{ color: "text.primary", fontSize: { xs: 18, lg: 20 }, mb: 1 }}>
              小松の夜を彩る上質な時間
            </Typography>
            <Typography sx={{ color: "text.primary", fontSize: { xs: 16, lg: 18 }, opacity: 0.9 }}>
              大人だけの特別な空間で過ごす、至福のひととき
            </Typography>
          </Box>

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", sm: "repeat(3, 1fr)" },
              gap: 3,
              mb: 4,
              maxWidth: 500,
              mx: "auto",
            }}
          >
            {INFO_ITEMS.map((item) => (
              <Box key={item.label} sx={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 1 }}>
                <item.icon sx={{ fontSize: 20, color: "primary.main" }} />
                <Typography variant="caption" sx={{ color: "primary.main" }}>
                  {item.label}
                </Typography>
                <Typography variant="body2" sx={{ color: "text.primary" }}>
                  {item.value}
                </Typography>
              </Box>
            ))}
          </Box>

          <Box sx={{ display: "flex", flexDirection: { xs: "column", sm: "row" }, gap: 2, justifyContent: "center" }}>
            <Button variant="primary" startIcon={<PhoneIcon sx={{ fontSize: 18 }} />} href="tel:0761-20-2022" component="a">
              ご予約・お問い合わせ
            </Button>
            <Button variant="outlined" href="#access" component="a">
              アクセス情報
            </Button>
          </Box>

          <Box sx={{ mt: 4, pt: 3, borderTop: "1px solid", borderColor: "rgba(255,255,255,0.2)" }}>
            <Typography variant="caption" sx={{ color: "text.secondary" }}>
              ※ 20歳未満の方のご利用はお断りしております
            </Typography>
          </Box>
        </Box>
      </Container>

      <Box
        sx={{
          position: "absolute",
          bottom: 32,
          left: "50%",
          transform: "translateX(-50%)",
          textAlign: "center",
        }}
      >
        <Typography variant="caption" sx={{ color: "text.secondary", display: "block", mb: 1 }}>
          scroll
        </Typography>
        <Box sx={{ width: 1, height: 48, bgcolor: "primary.main", mx: "auto", animation: "pulse 1.5s ease-in-out infinite" }} />
      </Box>

      <Box sx={{ position: "absolute", bottom: 32, right: 32, display: "flex", gap: 1 }}>
        {BACKGROUND_IMAGES.map((_, index) => (
          <Box
            key={index}
            component="button"
            onClick={() => setCurrentIndex(index)}
            sx={{
              width: 8,
              height: 8,
              borderRadius: "50%",
              border: "none",
              cursor: "pointer",
              bgcolor: index === currentIndex ? "primary.main" : "rgba(255,255,255,0.3)",
              transform: index === currentIndex ? "scale(1.25)" : "scale(1)",
              transition: "all 0.3s",
              "&:hover": { bgcolor: "rgba(255,255,255,0.5)" },
            }}
            aria-label={`スライド ${index + 1}`}
          />
        ))}
      </Box>

      <Box
        sx={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: 128,
          background: "linear-gradient(to top, #000000, transparent)",
        }}
      />
    </Box>
  );
}
