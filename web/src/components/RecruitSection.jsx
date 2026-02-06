import { Box, Typography } from "@mui/material";
import WorkspacePremiumIcon from "@mui/icons-material/WorkspacePremium";
import StarIcon from "@mui/icons-material/Star";
import FavoriteIcon from "@mui/icons-material/Favorite";
import PhoneIcon from "@mui/icons-material/Phone";
import { Container, Section, SectionTitle, FeatureCard, Button } from "./ui";

const BENEFITS = [
  {
    icon: <WorkspacePremiumIcon sx={{ fontSize: 28 }} />,
    title: "高収入保証",
    description: "業界最高水準の高収入をお約束します",
    detail: "日給5万円以上可能",
  },
  {
    icon: <StarIcon sx={{ fontSize: 28 }} />,
    title: "充実サポート",
    description: "未経験者も安心の研修システム",
    detail: "先輩ホステスが丁寧指導",
  },
  {
    icon: <FavoriteIcon sx={{ fontSize: 28 }} />,
    title: "働きやすい環境",
    description: "アットホームな職場環境",
    detail: "自由出勤制・送り完備",
  },
];

export default function RecruitSection() {
  return (
    <Section id="recruit" variant="gradientAlt">
      <Container>
        <SectionTitle title="RECRUIT" subtitle="共に働く仲間を募集しています" />

        <Box sx={{ textAlign: "center", mb: 8 }}>
          <Typography
            variant="h5"
            sx={{
              color: "primary.main",
              fontSize: { xs: "clamp(1.5rem, 4vw, 2.25rem)" },
              letterSpacing: "0.1em",
              mb: 4,
              lineHeight: 1.4,
            }}
          >
            あなたらしく輝ける場所で
            <br />
            新しいスタートを
          </Typography>
          <Typography sx={{ color: "text.primary", fontSize: { xs: 16, lg: 18 }, lineHeight: 1.8 }}>
            MASQUERADEでは、お客様に最高のおもてなしを提供してくださる女性スタッフを募集しています。
            <br />
            未経験の方も大歓迎。充実した研修制度とサポート体制で、あなたの成長をしっかりとバックアップいたします。
          </Typography>
        </Box>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "repeat(3, 1fr)" },
            gap: 4,
            mb: 8,
          }}
        >
          {BENEFITS.map((b) => (
            <FeatureCard
              key={b.title}
              icon={b.icon}
              title={b.title}
              description={b.description}
              detail={b.detail}
            />
          ))}
        </Box>

        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", lg: "1fr 1fr" }, gap: 8 }}>
          <Box
            sx={{
              p: 4,
              bgcolor: "background.paper",
              border: "1px solid",
              borderColor: "rgba(212, 175, 55, 0.2)",
            }}
          >
            <Typography variant="h6" sx={{ color: "primary.main", mb: 4 }}>
              募集要項
            </Typography>
            {[
              {
                heading: "募集職種",
                items: ["・ホステス（コンパニオン）", "・ボーイ（サービススタッフ）"],
              },
              {
                heading: "応募資格",
                items: ["・18歳以上（高校生不可）", "・週2日以上出勤可能な方", "・接客にやりがいを感じられる方"],
              },
              {
                heading: "勤務時間",
                items: ["20:00 - 0:00（自由出勤制）"],
              },
              {
                heading: "給与",
                items: [
                  "ホステス: 時給 3,000円〜 + 各種バック、日給5万円以上も可能",
                  "ボーイ: 時給 1,500円〜",
                ],
              },
              {
                heading: "待遇・福利厚生",
                items: ["・送り完備（専用車での送迎）", "・ドレス・ヘアメイク無料", "・研修制度充実", "・日払い・週払い対応"],
              },
            ].map((block) => (
              <Box key={block.heading} sx={{ pb: 4, mb: 4, borderBottom: "1px solid", borderColor: "rgba(255,255,255,0.1)" }}>
                <Typography sx={{ color: "text.primary", mb: 1 }}>{block.heading}</Typography>
                {block.items.map((text) => (
                  <Typography key={text} variant="body2" sx={{ color: "text.secondary" }}>
                    {text}
                  </Typography>
                ))}
              </Box>
            ))}
          </Box>

          <Box>
            <Box
              sx={{
                p: 4,
                mb: 4,
                border: "1px solid",
                borderColor: "primary.main",
                background: "linear-gradient(to bottom, #2a241a, #1a1a1a)",
              }}
            >
              <Typography variant="h6" sx={{ color: "primary.main", mb: 3, textAlign: "center" }}>
                応募・お問い合わせ
              </Typography>
              <Typography sx={{ color: "text.primary", textAlign: "center", mb: 4 }}>
                まずはお気軽にお電話ください。面接や体験入店のご相談も承ります。
              </Typography>
              <Typography variant="caption" sx={{ color: "primary.main", display: "block", textAlign: "center", mb: 0.5 }}>
                面接・応募専用ダイヤル
              </Typography>
              <Typography sx={{ fontSize: 32, fontWeight: 700, color: "text.primary", textAlign: "center", mb: 1 }}>
                0761-20-2022
              </Typography>
              <Typography variant="body2" sx={{ color: "text.secondary", textAlign: "center", mb: 4 }}>
                受付時間：15:00 - 24:00
              </Typography>
              <Button variant="primary" fullWidth component="a" href="tel:0761-20-2022" startIcon={<PhoneIcon />}>
                今すぐ応募する
              </Button>
              <Typography variant="caption" sx={{ color: "text.secondary", display: "block", textAlign: "center", mt: 2 }}>
                ※ 面接は随時受け付けております
              </Typography>
            </Box>

            <Box
              sx={{
                p: 4,
                bgcolor: "background.paper",
                border: "1px solid",
                borderColor: "rgba(212, 175, 55, 0.2)",
              }}
            >
              <Typography variant="h6" sx={{ color: "primary.main", mb: 2, textAlign: "center" }}>
                体験入店について
              </Typography>
              <Typography variant="body2" sx={{ color: "text.primary", textAlign: "center", mb: 2 }}>
                いきなりお仕事を始めるのが不安な方は、まずは体験入店からスタートできます。
              </Typography>
              <Box sx={{ bgcolor: "#0f0f0f", p: 2, borderRadius: 1, textAlign: "center", mb: 2 }}>
                <Typography sx={{ color: "primary.main", mb: 0.5 }}>体験入店保証</Typography>
                <Typography sx={{ color: "text.primary", fontWeight: 700, fontSize: 20 }}>
                  ¥10,000
                </Typography>
                <Typography variant="caption" sx={{ color: "text.secondary" }}>
                  （3時間勤務）
                </Typography>
              </Box>
              <Typography variant="caption" sx={{ color: "text.secondary", display: "block", textAlign: "center" }}>
                ※ 体験入店時もドレス貸し出し・送りサービスあり
                <br />※ 当日現金でお支払いします
              </Typography>
            </Box>

            <Box sx={{ textAlign: "center", mt: 4 }}>
              <Button variant="outlined">よくある質問を見る</Button>
            </Box>
          </Box>
        </Box>

        <Box sx={{ mt: 8, pt: 6, borderTop: "1px solid", borderColor: "rgba(212, 175, 55, 0.2)", textAlign: "center" }}>
          <Typography variant="h6" sx={{ color: "primary.main", mb: 3 }}>
            一緒に素敵な時間を創りませんか？
          </Typography>
          <Typography sx={{ color: "text.secondary", maxWidth: 700, mx: "auto", lineHeight: 1.7 }}>
            MASQUERADEでは、お客様に心から喜んでいただける接客を大切にしています。
            あなたの笑顔と心遣いで、特別な時間を一緒に創り上げましょう。
            お気軽にお電話ください。スタッフ一同、お待ちしております。
          </Typography>
        </Box>
      </Container>
    </Section>
  );
}
