import { useState } from "react";
import {
  Box,
  Typography,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  InputAdornment,
  CircularProgress,
} from "@mui/material";
import PhoneIcon from "@mui/icons-material/Phone";
import EmailIcon from "@mui/icons-material/Email";
import ScheduleIcon from "@mui/icons-material/Schedule";
import PersonIcon from "@mui/icons-material/Person";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import { Container, Section, SectionTitle, Button } from "./ui";

const timeSlots = ["20:00", "20:30", "21:00", "21:30", "22:00", "22:30", "23:00", "23:30"];

const inputSx = {
  "& .MuiOutlinedInput-root": {
    bgcolor: "#0f0f0f",
    "& fieldset": { borderColor: "rgba(212, 175, 55, 0.3)" },
    "&:hover fieldset": { borderColor: "rgba(212, 175, 55, 0.5)" },
    "&.Mui-focused fieldset": { borderColor: "primary.main" },
  },
  "& .MuiInputLabel-root": { color: "primary.main" },
  "& .MuiInputBase-input": { color: "text.primary" },
};

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    visitDate: "",
    visitTime: "",
    guests: "1",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    await new Promise((r) => setTimeout(r, 2000));
    setIsSubmitting(false);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: "",
        phone: "",
        email: "",
        visitDate: "",
        visitTime: "",
        guests: "1",
        message: "",
      });
    }, 3000);
  };

  return (
    <Section id="contact" variant="gradient">
      <Container>
        <SectionTitle
          title="CONTACT"
          subtitle="ご予約・お問い合わせはこちらから"
        />

        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", lg: "1fr 1fr" }, gap: 8 }}>
          <Box sx={{ display: "flex", flexDirection: "column", gap: 4 }}>
            <Box
              sx={{
                p: 4,
                border: "1px solid",
                borderColor: "primary.main",
                background: "linear-gradient(to bottom, #2a241a, #1a1a1a)",
                textAlign: "center",
              }}
            >
              <Box
                sx={{
                  width: 64,
                  height: 64,
                  borderRadius: "50%",
                  bgcolor: "primary.main",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  mx: "auto",
                  mb: 2,
                }}
              >
                <PhoneIcon sx={{ fontSize: 24, color: "primary.contrastText" }} />
              </Box>
              <Typography variant="h6" sx={{ color: "primary.main", mb: 2 }}>
                お電話でのご予約
              </Typography>
              <Typography sx={{ fontSize: 32, fontWeight: 700, color: "text.primary", mb: 1 }}>
                0761-20-2022
              </Typography>
              <Typography variant="body2" sx={{ color: "text.secondary", mb: 3 }}>
                受付時間：20:00 - 0:00
              </Typography>
              <Button variant="primary" fullWidth component="a" href="tel:0761-20-2022">
                今すぐ電話する
              </Button>
            </Box>

            <Box sx={{ p: 4, bgcolor: "background.paper", border: "1px solid", borderColor: "rgba(212, 175, 55, 0.2)" }}>
              <Typography variant="h6" sx={{ color: "primary.main", mb: 2, display: "flex", alignItems: "center", gap: 1 }}>
                <ScheduleIcon /> 営業案内
              </Typography>
              <Box sx={{ "& > *": { py: 1.5, borderBottom: "1px solid", borderColor: "rgba(255,255,255,0.1)", display: "flex", justifyContent: "space-between" } }}>
                <Typography>営業時間</Typography>
                <Typography sx={{ color: "text.primary" }}>20:00 - 0:00</Typography>
              </Box>
              <Box sx={{ "& > *": { py: 1.5, borderBottom: "1px solid", borderColor: "rgba(255,255,255,0.1)", display: "flex", justifyContent: "space-between" } }}>
                <Typography>営業日</Typography>
                <Typography sx={{ color: "text.primary" }}>月〜土曜日</Typography>
              </Box>
              <Box sx={{ "& > *": { py: 1.5, display: "flex", justifyContent: "space-between" } }}>
                <Typography>定休日</Typography>
                <Typography sx={{ color: "text.primary" }}>日曜日</Typography>
              </Box>
              <Box sx={{ mt: 2, pt: 2, borderTop: "1px solid", borderColor: "rgba(212, 175, 55, 0.2)" }}>
                <Typography variant="caption" sx={{ color: "text.secondary" }}>
                  ※ ご予約はお電話にて承っております
                  <br />※ 当日のご予約も可能です
                  <br />※ 祝日が月曜日の場合、日曜日営業・月曜日休業
                </Typography>
              </Box>
            </Box>

            <Box sx={{ p: 4, bgcolor: "background.paper", border: "1px solid", borderColor: "rgba(212, 175, 55, 0.2)" }}>
              <Typography variant="h6" sx={{ color: "primary.main", mb: 2 }}>
                その他のお問い合わせ
              </Typography>
              <Box sx={{ display: "flex", alignItems: "flex-start", gap: 2, mb: 2 }}>
                <Box sx={{ width: 48, height: 48, borderRadius: "50%", bgcolor: "rgba(212, 175, 55, 0.1)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <EmailIcon sx={{ color: "primary.main", fontSize: 18 }} />
                </Box>
                <Box>
                  <Typography sx={{ color: "text.primary" }}>メール</Typography>
                  <Typography variant="body2" sx={{ color: "text.secondary" }}>info@masquerade-komatsu.com</Typography>
                  <Typography variant="caption" sx={{ color: "text.secondary" }}>※ 返信は営業時間内</Typography>
                </Box>
              </Box>
            </Box>
          </Box>

          <Box sx={{ p: 4, bgcolor: "background.paper", border: "1px solid", borderColor: "rgba(212, 175, 55, 0.2)" }}>
            <Typography variant="h6" sx={{ color: "primary.main", mb: 4, textAlign: "center" }}>
              Web予約フォーム
            </Typography>

            {submitted ? (
              <Box sx={{ textAlign: "center", py: 6 }}>
                <Box
                  sx={{
                    width: 64,
                    height: 64,
                    borderRadius: "50%",
                    bgcolor: "primary.main",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    mx: "auto",
                    mb: 2,
                  }}
                >
                  <CheckCircleIcon sx={{ fontSize: 32, color: "primary.contrastText" }} />
                </Box>
                <Typography variant="h6" sx={{ color: "text.primary", mb: 1 }}>
                  ご予約を承りました
                </Typography>
                <Typography variant="body2" sx={{ color: "text.secondary" }}>
                  担当者よりお電話にてご連絡いたします。お楽しみにお待ちください。
                </Typography>
              </Box>
            ) : (
              <form onSubmit={handleSubmit}>
                <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
                  <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" }, gap: 3 }}>
                    <TextField
                      name="name"
                      label="お名前"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="お名前をご入力ください"
                      InputProps={{ startAdornment: <InputAdornment position="start"><PersonIcon sx={{ color: "text.secondary" }} /></InputAdornment> }}
                      sx={inputSx}
                    />
                    <TextField
                      name="phone"
                      label="電話番号"
                      required
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="090-1234-5678"
                      InputProps={{ startAdornment: <InputAdornment position="start"><PhoneIcon sx={{ color: "text.secondary" }} /></InputAdornment> }}
                      sx={inputSx}
                    />
                  </Box>
                  <TextField
                    name="email"
                    label="メールアドレス"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    InputProps={{ startAdornment: <InputAdornment position="start"><EmailIcon sx={{ color: "text.secondary" }} /></InputAdornment> }}
                    sx={inputSx}
                  />
                  <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" }, gap: 3 }}>
                    <TextField
                      name="visitDate"
                      label="来店希望日"
                      type="date"
                      value={formData.visitDate}
                      onChange={handleChange}
                      InputProps={{ startAdornment: <InputAdornment position="start"><CalendarMonthIcon sx={{ color: "text.secondary" }} /></InputAdornment> }}
                      sx={inputSx}
                      InputLabelProps={{ shrink: true }}
                    />
                    <FormControl sx={inputSx}>
                      <InputLabel>来店希望時間</InputLabel>
                      <Select
                        name="visitTime"
                        value={formData.visitTime}
                        onChange={handleChange}
                        label="来店希望時間"
                      >
                        <MenuItem value="">時間をお選びください</MenuItem>
                        {timeSlots.map((t) => (
                          <MenuItem key={t} value={t}>{t}</MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                  </Box>
                  <FormControl sx={inputSx}>
                    <InputLabel>人数</InputLabel>
                    <Select
                      name="guests"
                      value={formData.guests}
                      onChange={handleChange}
                      label="人数"
                    >
                      {[1, 2, 3, 4, 5, 6].map((n) => (
                        <MenuItem key={n} value={String(n)}>{n}名</MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                  <TextField
                    name="message"
                    label="ご要望・メッセージ"
                    multiline
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="ご要望やご質問がございましたらお聞かせください"
                    sx={inputSx}
                  />
                  <Button type="submit" variant="primary" disabled={isSubmitting} fullWidth>
                    {isSubmitting ? (
                      <Box sx={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 1 }}>
                        <CircularProgress size={20} sx={{ color: "primary.contrastText" }} />
                        送信中...
                      </Box>
                    ) : (
                      "予約を送信する"
                    )}
                  </Button>
                  <Typography variant="caption" sx={{ color: "text.secondary", textAlign: "center" }}>
                    送信いただいた内容を確認の上、担当者よりお電話いたします。お急ぎの場合は直接お電話でご連絡ください。
                  </Typography>
                </Box>
              </form>
            )}
          </Box>
        </Box>
      </Container>
    </Section>
  );
}
