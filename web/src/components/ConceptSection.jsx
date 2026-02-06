import { Box, Typography } from "@mui/material";
import { Container, Section, SectionTitle, FeatureCard } from "./ui";

const FEATURES = [
  {
    title: "駅近立地",
    description: "小松駅徒歩8分、新幹線・ホテルからのアクセス抜群の好立地",
    icon: <Box sx={{ width: 32, height: 32, borderRadius: "50%", bgcolor: "primary.main" }} />,
  },
  {
    title: "心のこもったサービス",
    description:
      "厳選された女性スタッフが、お客様一人ひとりに寄り添った丁寧なおもてなしを提供いたします。会話を楽しみながら、特別な時間をお約束します。",
    icon: <Box sx={{ width: 32, height: 32, borderRadius: "50%", bgcolor: "primary.main" }} />,
  },
  {
    title: "カラオケ無料",
    description: "北陸エリアでも珍しいカラオケを無料でご提供し、楽しいひとときを演出",
    icon: <Box sx={{ width: 32, height: 32, borderRadius: "50%", bgcolor: "primary.main" }} />,
  },
];

export default function ConceptSection() {
  return (
    <Section id="concept" variant="gradient">
      <Container>
        <SectionTitle
          title="CONCEPT"
          subtitle="小松市で上質な夜をお過ごしいただく、大人の時間を彩るおもてなし"
        />

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", lg: "1fr 1fr" },
            gap: 8,
            mb: 10,
          }}
        >
          <Box sx={{ "& > * + *": { mt: 4 } }}>
            {[
              {
                heading: "洗練された空間",
                body: "小松駅前の好立地で、新幹線やホテルからのアクセスも良好。石川県小松市のキャバクラ・ガールズバーとして、上質な家具と照明が織りなす洗練されたインテリアで、心安らぐひとときをお過ごしいただけます。",
              },
              {
                heading: "心のこもったサービス",
                body: "小松市のクラブ・ラウンジの中でも特に厳選された女性スタッフが、お客様一人ひとりに寄り添った丁寧なおもてなしを提供いたします。会話を楽しみながら、特別な時間をお約束します。",
              },
              {
                heading: "プライベートな空間",
                body: "小松エリアのスナック・夜店とは一線を画すプライバシーを重視した空間設計で、大切なお客様に安心してお過ごしいただける落ち着いた環境をご用意しております。",
              },
            ].map((item) => (
              <Box key={item.heading}>
                <Typography
                  component="h3"
                  variant="h6"
                  sx={{ color: "primary.main", letterSpacing: "0.08em", mb: 1 }}
                >
                  {item.heading}
                </Typography>
                <Typography sx={{ color: "text.primary", fontSize: 16, lineHeight: 1.8 }}>
                  {item.body}
                </Typography>
              </Box>
            ))}
          </Box>

          <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
            <Box sx={{ position: "relative", overflow: "hidden", borderRadius: 1 }}>
              <img
                src="https://images.pexels.com/photos/1267320/pexels-photo-1267320.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="小松市キャバクラ MASQUERADE 店内の雰囲気"
                style={{ width: "100%", height: 300, objectFit: "cover" }}
              />
              <Box
                sx={{
                  position: "absolute",
                  inset: 0,
                  background: "linear-gradient(to top, rgba(0,0,0,0.3), transparent)",
                }}
              />
            </Box>
            <Box sx={{ position: "relative", overflow: "hidden", borderRadius: 1 }}>
              <img
                src="https://images.pexels.com/photos/274192/pexels-photo-274192.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="小松ガールズバー MASQUERADE バーカウンター"
                style={{ width: "100%", height: 200, objectFit: "cover" }}
              />
              <Box
                sx={{
                  position: "absolute",
                  inset: 0,
                  background: "linear-gradient(to top, rgba(0,0,0,0.3), transparent)",
                }}
              />
            </Box>
          </Box>
        </Box>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "repeat(3, 1fr)" },
            gap: 4,
          }}
        >
          {FEATURES.map((feature) => (
            <FeatureCard
              key={feature.title}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
            />
          ))}
        </Box>
      </Container>
    </Section>
  );
}
