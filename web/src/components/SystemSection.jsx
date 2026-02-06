import { Box, Typography } from "@mui/material";
import { Container, Section, SectionTitle } from "./ui";

const SET_CHARGES = [
  { label: "1名様", price: "¥5,000", highlight: false },
  { label: "2名様", price: "¥4,000", highlight: false },
  { label: "3～4名様", price: "¥3,000", highlight: true, badge: "団体様割引" },
  { label: "5名様以上", price: "¥2,000", highlight: true, badge: "団体様割引" },
];

export default function SystemSection() {
  return (
    <Section id="system" variant="gradientAlt">
      <Container>
        <SectionTitle
          title="SYSTEM"
          subtitle="明確な料金システムで、安心してお楽しみいただけます"
        />

        <Box sx={{ textAlign: "center", mb: 8 }}>
          <Box
            sx={{
              maxWidth: 800,
              mx: "auto",
              p: 4,
              border: "1px solid",
              borderColor: "rgba(212, 175, 55, 0.3)",
              background: "linear-gradient(to right, rgba(212,175,55,0.2), rgba(212,175,55,0.1))",
            }}
          >
            <Typography variant="h6" sx={{ color: "primary.main", mb: 2 }}>
              時間制限なしのシステム
            </Typography>
            <Typography sx={{ color: "text.primary", mb: 2 }}>
              次の店内ご予約が入るまでは、時間は無制限となっております！
            </Typography>
            <Typography variant="body2" sx={{ color: "text.secondary" }}>
              ※ 店内予約混雑時は時間制となります
              <br />※ ご同伴の女性のお客様は無料！
              <br />※ 店内最大50名様までご利用可能
            </Typography>
          </Box>
        </Box>

        <Typography
          variant="h5"
          sx={{ color: "primary.main", textAlign: "center", letterSpacing: "0.1em", mb: 6 }}
        >
          SET CHARGES
        </Typography>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "1fr 1fr", lg: "repeat(4, 1fr)" },
            gap: 3,
            mb: 8,
          }}
        >
          {SET_CHARGES.map((item) => (
            <Box
              key={item.label}
              sx={{
                position: "relative",
                p: 3,
                textAlign: "center",
                border: item.highlight ? "2px solid" : "1px solid",
                borderColor: "primary.main",
                bgcolor: item.highlight ? "rgba(58, 48, 35, 0.5)" : "background.paper",
                background: item.highlight
                  ? "linear-gradient(to bottom, #2a2a2a, #1a1a1a)"
                  : "linear-gradient(to bottom, #2a2a2a, #1a1a1a)",
              }}
            >
              {item.badge && (
                <Box
                  sx={{
                    position: "absolute",
                    top: 0,
                    left: "50%",
                    transform: "translate(-50%, -50%)",
                    bgcolor: "primary.main",
                    color: "primary.contrastText",
                    px: 1.5,
                    py: 0.5,
                    fontSize: 10,
                    letterSpacing: "0.1em",
                  }}
                >
                  {item.badge}
                </Box>
              )}
              <Typography sx={{ color: "primary.main", fontSize: 20, mb: 1, mt: item.badge ? 1 : 0 }}>
                {item.label}
              </Typography>
              <Typography sx={{ color: "text.primary", fontWeight: 700, fontSize: 32 }}>
                {item.price}
              </Typography>
            </Box>
          ))}
        </Box>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", lg: "1fr 1fr" },
            gap: 6,
          }}
        >
          <Box>
            <Typography
              variant="h6"
              sx={{ color: "primary.main", textAlign: "center", mb: 3 }}
            >
              お客様ドリンク
            </Typography>
            <Box
              sx={{
                bgcolor: "background.paper",
                border: "1px solid",
                borderColor: "rgba(212, 175, 55, 0.2)",
                p: 3,
              }}
            >
              <Box
                sx={{
                  bgcolor: "rgba(212, 175, 55, 0.1)",
                  border: "1px solid",
                  borderColor: "rgba(212, 175, 55, 0.3)",
                  p: 2,
                  mb: 2,
                  textAlign: "center",
                }}
              >
                <Typography sx={{ color: "primary.main", fontSize: 18 }}>飲み放題</Typography>
                <Typography variant="body2" sx={{ color: "text.primary" }}>
                  生ビール・ハイボール・焼酎・水割り・サワー類
                </Typography>
              </Box>
              <Box sx={{ display: "flex", justifyContent: "space-between", py: 1, borderBottom: "1px solid", borderColor: "rgba(255,255,255,0.1)" }}>
                <Typography>シャンパン（ボトル）</Typography>
                <Typography sx={{ color: "primary.main" }}>¥15,000〜</Typography>
              </Box>
              <Box sx={{ display: "flex", justifyContent: "space-between", py: 1 }}>
                <Typography>ワイン（ボトル）</Typography>
                <Typography sx={{ color: "primary.main" }}>¥8,000〜</Typography>
              </Box>
            </Box>
          </Box>

          <Box>
            <Typography
              variant="h6"
              sx={{ color: "primary.main", textAlign: "center", mb: 3 }}
            >
              女性ドリンク
            </Typography>
            <Box
              sx={{
                bgcolor: "background.paper",
                border: "1px solid",
                borderColor: "rgba(212, 175, 55, 0.2)",
                p: 3,
              }}
            >
              {[
                ["ソフトドリンク", "¥1,000"],
                ["ビール・サワー", "¥1,500"],
                ["カクテル", "¥2,000"],
                ["シャンパン（グラス）", "¥3,000"],
                ["同伴出勤", "¥5,000"],
              ].map(([name, price]) => (
                <Box
                  key={name}
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    py: 1,
                    borderBottom: "1px solid",
                    borderColor: "rgba(255,255,255,0.1)",
                  }}
                >
                  <Typography>{name}</Typography>
                  <Typography sx={{ color: "primary.main" }}>{price}</Typography>
                </Box>
              ))}
            </Box>
          </Box>
        </Box>

        <Box sx={{ mt: 8, pt: 4, borderTop: "1px solid", borderColor: "rgba(212, 175, 55, 0.2)" }}>
          <Typography
            variant="h6"
            sx={{ color: "primary.main", textAlign: "center", mb: 2 }}
          >
            ご利用案内
          </Typography>
          <Box sx={{ maxWidth: 800, mx: "auto" }}>
            <Typography variant="body2" sx={{ color: "text.secondary" }}>
              ・表示価格は全て税込みです
              <br />
              ・お支払いは現金・クレジットカードをご利用いただけます
              <br />
              ・ご予約のキャンセルは当日18時までにご連絡ください
              <br />
              ・20歳未満の方のご入店はお断りしております
              <br />・ご同伴の女性のお客様は入場料無料です
            </Typography>
          </Box>
        </Box>
      </Container>
    </Section>
  );
}
