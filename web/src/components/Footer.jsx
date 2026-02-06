import {
  Box,
  Typography,
  Link,
  Grid,
  IconButton,
} from "@mui/material";
import PhoneIcon from "@mui/icons-material/Phone";
import EmailIcon from "@mui/icons-material/Email";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import InstagramIcon from "@mui/icons-material/Instagram";
import XIcon from "@mui/icons-material/X";
import FacebookIcon from "@mui/icons-material/Facebook";
import { Container } from "./ui";

const SOCIAL_LINKS = [
  { icon: InstagramIcon, label: "Instagram", href: "#" },
  { icon: XIcon, label: "X (Twitter)", href: "#" },
  { icon: FacebookIcon, label: "Facebook", href: "#" },
];

const FOOTER_LINKS = {
  services: [
    { name: "CONCEPT", href: "#concept" },
    { name: "SYSTEM", href: "#system" },
    { name: "ACCESS", href: "#access" },
    { name: "CONTACT", href: "#contact" },
  ],
  company: [
    { name: "店舗概要", href: "/store-info" },
    { name: "RECRUIT", href: "/recruit" },
    { name: "お知らせ", href: "/news" },
  ],
  legal: [
    { name: "プライバシーポリシー", href: "/privacy" },
    { name: "利用規約", href: "/terms" },
    { name: "特定商取引法", href: "/commerce" },
    { name: "サイトマップ", href: "/site-map" },
  ],
};

const linkSx = {
  display: "block",
  color: "text.secondary",
  fontSize: 14,
  letterSpacing: "0.02em",
  "&:hover": { color: "primary.main" },
};

function FooterLinkColumn({ title, links }) {
  return (
    <Box sx={{ "& > * + *": { mt: 2 } }}>
      <Typography
        component="h3"
        variant="h6"
        sx={{
          color: "primary.main",
          fontSize: 18,
          letterSpacing: "0.1em",
          mb: 2,
        }}
      >
        {title}
      </Typography>
      <Box component="nav" sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
        {links.map((link) => (
          <Link key={link.name} href={link.href} sx={linkSx}>
            {link.name}
          </Link>
        ))}
      </Box>
    </Box>
  );
}

export default function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        background: "linear-gradient(to bottom, #1a1a1a, #000000)",
        borderTop: "1px solid",
        borderColor: "rgba(212, 175, 55, 0.2)",
      }}
    >
      <Container>
        <Box sx={{ pt: 8, pb: 6 }}>
          <Grid container spacing={6}>
            <Grid item xs={12} md={6} lg={3}>
              <Typography
                sx={{
                  fontWeight: 700,
                  fontSize: 24,
                  color: "primary.main",
                  letterSpacing: "0.1em",
                  mb: 1,
                }}
              >
                MASQUERADE
              </Typography>
              <Typography variant="caption" sx={{ color: "text.secondary", letterSpacing: "0.2em" }}>
                KOMATSU
              </Typography>
              <Typography sx={{ color: "text.secondary", fontSize: 14, mt: 2, lineHeight: 1.6 }}>
                小松の一等地に佇む、大人の上質な時間を提供するお店です。
              </Typography>
              <Box sx={{ mt: 4, display: "flex", flexDirection: "column", gap: 2 }}>
                <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                  <PhoneIcon sx={{ fontSize: 16, color: "primary.main" }} />
                  <Typography sx={{ color: "text.primary", fontSize: 14 }}>0761-20-2022</Typography>
                </Box>
                <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                  <EmailIcon sx={{ fontSize: 16, color: "primary.main" }} />
                  <Typography sx={{ color: "text.primary", fontSize: 14 }}>info@masquerade-komatsu.com</Typography>
                </Box>
                <Box sx={{ display: "flex", alignItems: "flex-start", gap: 1.5 }}>
                  <LocationOnIcon sx={{ fontSize: 16, color: "primary.main", mt: 0.25 }} />
                  <Typography sx={{ color: "text.primary", fontSize: 14, lineHeight: 1.5 }}>
                    石川県小松市土居原町 199
                    <br />
                    VILLAビル 3F
                  </Typography>
                </Box>
                <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                  <AccessTimeIcon sx={{ fontSize: 16, color: "primary.main" }} />
                  <Typography sx={{ color: "text.primary", fontSize: 14 }}>20:00 - 3:00</Typography>
                </Box>
              </Box>
            </Grid>
            <Grid item xs={12} md={6} lg={3}>
              <FooterLinkColumn title="MENU" links={FOOTER_LINKS.services} />
            </Grid>
            <Grid item xs={12} md={6} lg={3}>
              <FooterLinkColumn title="INFORMATION" links={FOOTER_LINKS.company} />
            </Grid>
            <Grid item xs={12} md={6} lg={3}>
              <FooterLinkColumn title="OTHER" links={FOOTER_LINKS.legal} />
              <Typography sx={{ color: "primary.main", fontSize: 14, letterSpacing: "0.1em", mt: 4, mb: 2 }}>
                SOCIAL MEDIA
              </Typography>
              <Box sx={{ display: "flex", gap: 1.5 }}>
                {SOCIAL_LINKS.map((social) => {
                  const Icon = social.icon;
                  return (
                    <IconButton
                      key={social.label}
                      component="a"
                      href={social.href}
                      aria-label={social.label}
                      sx={{
                        width: 40,
                        height: 40,
                        border: "1px solid",
                        borderColor: "rgba(212, 175, 55, 0.3)",
                        bgcolor: "rgba(212, 175, 55, 0.1)",
                        color: "primary.main",
                        "&:hover": {
                          bgcolor: "primary.main",
                          color: "primary.contrastText",
                          borderColor: "primary.main",
                        },
                      }}
                    >
                      <Icon sx={{ fontSize: 16 }} />
                    </IconButton>
                  );
                })}
              </Box>
            </Grid>
          </Grid>
        </Box>

        <Box
          sx={{
            borderTop: "1px solid",
            borderColor: "rgba(212, 175, 55, 0.2)",
            py: 4,
            display: "flex",
            flexDirection: { xs: "column", lg: "row" },
            justifyContent: "space-between",
            alignItems: "center",
            gap: 3,
          }}
        >
          <Box sx={{ textAlign: { xs: "center", lg: "left" }}>
            <Typography sx={{ color: "text.disabled", fontSize: 14 }}>
              © 2025 MASQUERADE. All Rights Reserved.
            </Typography>
            <Typography sx={{ color: "text.secondary", fontSize: 12, mt: 0.5 }}>
              石川県公安委員会許可番号：第461234567890号
            </Typography>
          </Box>
          <Typography sx={{ color: "text.secondary", fontSize: 12 }}>
            20歳未満の方のご入店はお断りしております
          </Typography>
        </Box>

        <Box
          sx={{
            borderTop: "1px solid",
            borderColor: "rgba(212, 175, 55, 0.1)",
            mt: 3,
            pt: 3,
            textAlign: "center",
          }}
        >
          <Typography sx={{ color: "primary.main", fontSize: 14, mb: 2 }}>
            個人情報保護方針
          </Typography>
          <Box sx={{ maxWidth: 800, mx: "auto" }}>
            <Typography sx={{ color: "text.secondary", fontSize: 12, lineHeight: 1.6 }}>
              当店では、お客様の個人情報を適切に保護し、安心してご利用いただけるよう努めております。
              お預かりした個人情報は、ご予約・サービス提供・お問い合わせ対応の目的のみに使用し、
              第三者への提供は一切行いません。
            </Typography>
            <Typography sx={{ color: "text.disabled", fontSize: 11, mt: 1.5 }}>
              個人情報の取扱いに関するお問い合わせ：info@masquerade-komatsu.com
              | 個人情報保護責任者：店長 田中 |
              石川県個人情報保護条例に基づく管理を徹底しております
            </Typography>
          </Box>
        </Box>
      </Container>

      <Box
        sx={{
          background: "linear-gradient(to right, #2a241a, #1a1a1a)",
          borderTop: "1px solid",
          borderColor: "rgba(212, 175, 55, 0.3)",
          py: 2,
        }}
      >
        <Container>
          <Box
            sx={{
              display: "flex",
              flexDirection: { xs: "column", sm: "row" },
              justifyContent: "center",
              alignItems: "center",
              gap: 2,
              textAlign: "center",
            }}
          >
            <Typography sx={{ color: "primary.main", fontSize: 14 }}>
              緊急時・トラブル時のご連絡先：
            </Typography>
            <Link
              href="tel:0761-20-2022"
              sx={{
                fontWeight: 700,
                color: "text.primary",
                fontSize: 14,
                "&:hover": { color: "primary.main" },
              }}
            >
              0761-20-2022
            </Link>
            <Typography sx={{ color: "text.secondary", fontSize: 12 }}>
              (24時間対応)
            </Typography>
          </Box>
        </Container>
      </Box>
    </Box>
  );
}
