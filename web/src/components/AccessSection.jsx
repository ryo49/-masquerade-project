import { Box, Typography } from "@mui/material";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import PhoneIcon from "@mui/icons-material/Phone";
import ScheduleIcon from "@mui/icons-material/Schedule";
import TrainIcon from "@mui/icons-material/Train";
import DirectionsCarIcon from "@mui/icons-material/DirectionsCar";
import { Container, Section, SectionTitle, Button } from "./ui";

export default function AccessSection() {
  return (
    <Section id="access" variant="gradient">
      <Container>
        <SectionTitle
          title="ACCESS"
          subtitle="小松市の中心部に位置し、アクセス良好な立地です"
        />

        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", lg: "1fr 1fr" }, gap: 8 }}>
          <Box>
            <Box
              sx={{
                p: 4,
                mb: 4,
                bgcolor: "background.paper",
                border: "1px solid",
                borderColor: "rgba(212, 175, 55, 0.2)",
              }}
            >
              <Typography variant="h6" sx={{ color: "primary.main", mb: 4 }}>
                INFORMATION
              </Typography>
              <Box sx={{ "& > * + *": { mt: 4 } }}>
                <Box>
                  <Typography variant="body2" sx={{ color: "primary.main", mb: 1 }}>
                    店名
                  </Typography>
                  <Typography sx={{ color: "text.primary", fontSize: 18 }}>
                    MASQUERADE
                  </Typography>
                </Box>
                <Box sx={{ display: "flex", alignItems: "flex-start", gap: 1 }}>
                  <LocationOnIcon sx={{ color: "primary.main", fontSize: 18, mt: 0.25 }} />
                  <Box>
                    <Typography variant="body2" sx={{ color: "primary.main", mb: 1 }}>
                      住所
                    </Typography>
                    <Typography sx={{ color: "text.primary", fontSize: 16, lineHeight: 1.6 }}>
                      〒923-0864
                      <br />
                      石川県小松市土居原町 199
                      <br />
                      VILLAビル 3F
                    </Typography>
                  </Box>
                </Box>
                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                  <PhoneIcon sx={{ color: "primary.main", fontSize: 16 }} />
                  <Box>
                    <Typography variant="body2" sx={{ color: "primary.main", mb: 1 }}>
                      電話
                    </Typography>
                    <Typography sx={{ color: "text.primary", fontSize: 18 }}>
                      0761-20-2022
                    </Typography>
                  </Box>
                </Box>
                <Box sx={{ display: "flex", alignItems: "flex-start", gap: 1 }}>
                  <ScheduleIcon sx={{ color: "primary.main", fontSize: 16 }} />
                  <Box>
                    <Typography variant="body2" sx={{ color: "primary.main", mb: 1 }}>
                      営業時間
                    </Typography>
                    <Typography sx={{ color: "text.primary", fontSize: 16 }}>
                      20:00 - 0:00
                    </Typography>
                    <Typography variant="body2" sx={{ color: "text.secondary" }}>
                      年中無休
                    </Typography>
                  </Box>
                </Box>
              </Box>
            </Box>

            <Box
              sx={{
                p: 4,
                bgcolor: "background.paper",
                border: "1px solid",
                borderColor: "rgba(212, 175, 55, 0.2)",
              }}
            >
              <Typography variant="h6" sx={{ color: "primary.main", mb: 3 }}>
                交通アクセス
              </Typography>
              <Box sx={{ display: "flex", gap: 2, mb: 3 }}>
                <Box
                  sx={{
                    width: 40,
                    height: 40,
                    borderRadius: "50%",
                    bgcolor: "rgba(212, 175, 55, 0.1)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <TrainIcon sx={{ color: "primary.main", fontSize: 18 }} />
                </Box>
                <Box>
                  <Typography sx={{ color: "text.primary", mb: 1 }}>
                    電車でお越しの場合
                  </Typography>
                  <Typography variant="body2" sx={{ color: "text.secondary" }}>
                    JR北陸本線「小松駅」徒歩8分
                    <br />
                    小松バス「土居原町」バス停徒歩2分
                    <br />
                    小松空港から車で約15分
                  </Typography>
                </Box>
              </Box>
              <Box sx={{ display: "flex", gap: 2 }}>
                <Box
                  sx={{
                    width: 40,
                    height: 40,
                    borderRadius: "50%",
                    bgcolor: "rgba(212, 175, 55, 0.1)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <DirectionsCarIcon sx={{ color: "primary.main", fontSize: 18 }} />
                </Box>
                <Box>
                  <Typography sx={{ color: "text.primary", mb: 1 }}>
                    お車でお越しの場合
                  </Typography>
                  <Typography variant="body2" sx={{ color: "text.secondary" }}>
                    北陸自動車道「小松IC」より5分
                    <br />
                    国道8号線「土居原町交差点」すぐ
                    <br />
                    専用駐車場完備（3台）
                  </Typography>
                </Box>
              </Box>
            </Box>
          </Box>

          <Box>
            <Box
              sx={{
                bgcolor: "background.paper",
                border: "1px solid",
                borderColor: "rgba(212, 175, 55, 0.2)",
                overflow: "hidden",
                mb: 4,
              }}
            >
              <Box sx={{ p: 3, borderBottom: "1px solid", borderColor: "rgba(212, 175, 55, 0.2)" }}>
                <Typography variant="h6" sx={{ color: "text.primary" }}>
                  MAP
                </Typography>
              </Box>
              <Box
                sx={{
                  height: 350,
                  bgcolor: "#0f0f0f",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  position: "relative",
                  backgroundImage: "linear-gradient(rgba(212,175,55,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(212,175,55,0.03) 1px, transparent 1px)",
                  backgroundSize: "25px 25px",
                }}
              >
                <Box sx={{ textAlign: "center" }}>
                  <LocationOnIcon sx={{ fontSize: 48, color: "primary.main", mb: 2 }} />
                  <Typography sx={{ color: "text.primary", fontSize: 18, mb: 1 }}>
                    MASQUERADE
                  </Typography>
                  <Typography variant="body2" sx={{ color: "text.secondary" }}>
                    石川県小松市土居原町 199
                    <br />
                    VILLAビル 3F
                  </Typography>
                </Box>
              </Box>
              <Box
                sx={{
                  p: 3,
                  bgcolor: "#0f0f0f",
                  borderTop: "1px solid",
                  borderColor: "rgba(212, 175, 55, 0.1)",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <Typography variant="body2" sx={{ color: "text.secondary" }}>
                  小松駅より徒歩8分
                </Typography>
                <Button variant="primary" component="a" href="https://maps.google.com" target="_blank" rel="noopener noreferrer">
                  Google Map
                </Button>
              </Box>
            </Box>

            <Box
              sx={{
                p: 4,
                border: "1px solid",
                borderColor: "primary.main",
                background: "linear-gradient(to bottom, #2a241a, #1a1a1a)",
                textAlign: "center",
              }}
            >
              <Typography variant="h6" sx={{ color: "primary.main", mb: 2 }}>
                RESERVATION
              </Typography>
              <Typography sx={{ color: "text.secondary", mb: 4 }}>
                ご予約・お問い合わせはお電話にて承っております
              </Typography>
              <Typography variant="caption" sx={{ color: "primary.main", display: "block", mb: 0.5 }}>
                TEL
              </Typography>
              <Typography sx={{ fontSize: 28, fontWeight: 700, color: "text.primary", mb: 1 }}>
                0761-20-2022
              </Typography>
              <Typography variant="body2" sx={{ color: "text.secondary", mb: 4 }}>
                受付時間：20:00 - 0:00
              </Typography>
              <Button variant="primary" fullWidth component="a" href="tel:0761-20-2022" startIcon={<PhoneIcon />}>
                今すぐ電話で予約
              </Button>
              <Box sx={{ mt: 3, pt: 3, borderTop: "1px solid", borderColor: "rgba(212, 175, 55, 0.2)" }}>
                <Typography variant="caption" sx={{ color: "text.secondary" }}>
                  ※ 20歳未満の方のご入店はお断りいたします
                </Typography>
              </Box>
            </Box>
          </Box>
        </Box>
      </Container>
    </Section>
  );
}
