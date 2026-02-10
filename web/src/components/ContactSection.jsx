import {
  Phone,
  Mail,
  MessageCircle,
  Clock,
  User,
  Calendar,
  Users,
} from "lucide-react";
import { useState } from "react";
import { Section, Container, SectionTitle, Button } from "./ui";

const TIME_SLOTS = [
  "20:00",
  "20:30",
  "21:00",
  "21:30",
  "22:00",
  "22:30",
  "23:00",
  "23:30",
];

const INITIAL_FORM = {
  name: "",
  phone: "",
  email: "",
  visitDate: "",
  visitTime: "",
  guests: "1",
  message: "",
};

const BUSINESS_INFO = [
  { label: "営業時間", value: "20:00 - 0:00" },
  { label: "営業日", value: "月〜土曜日" },
  { label: "定休日", value: "日曜日" },
];

const OTHER_CONTACTS = [
  {
    icon: Mail,
    title: "メール",
    value: "info@masquerade-komatsu.com",
    note: "※ 返信は営業時間内",
  },
  {
    icon: MessageCircle,
    title: "LINE",
    value: "@masquerade-komatsu",
    note: "※ お気軽にメッセージください",
  },
];

const inputBaseClass =
  "w-full pl-12 pr-4 py-3 bg-[#0f0f0f] border border-[#d4af37]/30 text-white placeholder-white/40 focus:outline-none focus:border-[#d4af37] transition-all duration-200 font-serif";
const labelClass =
  "block font-serif text-[#d4af37] text-[14px] mb-3 tracking-wide";
const iconLeftClass =
  "absolute left-4 top-1/2 transform -translate-y-1/2 text-white/40";

export default function ContactSection() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setIsSubmitting(false);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData(INITIAL_FORM);
    }, 3000);
  };

  return (
    <Section id="contact" variant="gradient">
      <Container>
        <SectionTitle
          title="CONTACT"
          subtitle="ご予約・お問い合わせはこちらから"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* 左側：連絡先情報 */}
          <div className="space-y-8">
            <div className="bg-gradient-to-b from-[#2a241a] to-[#1a1a1a] border border-[#d4af37] p-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-[#d4af37] rounded-full flex items-center justify-center mx-auto mb-6">
                  <Phone size={24} className="text-black" />
                </div>
                <h3 className="font-serif text-[24px] text-[#d4af37] tracking-wider mb-4">
                  お電話でのご予約
                </h3>
                <div className="mb-6">
                  <div className="font-serif text-[32px] text-white font-bold tracking-wide mb-2">
                    0761-20-2022
                  </div>
                  <div className="font-serif text-[14px] text-white/70 tracking-wide">
                    受付時間：20:00 - 0:00
                  </div>
                </div>
                <a href="tel:0761-20-2022" className="block">
                  <Button
                    variant="primary"
                    className="w-full py-4 text-[16px]"
                  >
                    今すぐ電話する
                  </Button>
                </a>
              </div>
            </div>

            <div className="bg-[#1a1a1a] border border-[#d4af37]/20 p-8">
              <h4 className="font-serif text-[20px] text-[#d4af37] tracking-wider mb-6 flex items-center gap-3">
                <Clock size={20} />
                営業案内
              </h4>
              <div className="space-y-4">
                {BUSINESS_INFO.map((row, i) => (
                  <div
                    key={row.label}
                    className={`flex justify-between items-center ${
                      i < BUSINESS_INFO.length - 1
                        ? "border-b border-white/10 pb-3"
                        : ""
                    }`}
                  >
                    <span className="font-serif text-white text-[16px] tracking-wide">
                      {row.label}
                    </span>
                    <span className="font-serif text-white/90 text-[16px]">
                      {row.value}
                    </span>
                  </div>
                ))}
              </div>
              <div className="mt-6 pt-6 border-t border-[#d4af37]/20">
                <p className="font-serif text-[12px] text-white/60 tracking-wide leading-relaxed">
                  ※ ご予約はお電話にて承っております
                  <br />※ 当日のご予約も可能です
                  <br />※ 祝日が月曜日の場合、日曜日営業・月曜日休業
                </p>
              </div>
            </div>

            <div className="bg-[#1a1a1a] border border-[#d4af37]/20 p-8">
              <h4 className="font-serif text-[20px] text-[#d4af37] tracking-wider mb-6">
                その他のお問い合わせ
              </h4>
              <div className="space-y-6">
                {OTHER_CONTACTS.map((item) => (
                  <div key={item.title} className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-[#d4af37]/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <item.icon size={18} className="text-[#d4af37]" />
                    </div>
                    <div>
                      <h5 className="font-serif text-white text-[16px] tracking-wide mb-1">
                        {item.title}
                      </h5>
                      <p className="font-serif text-white/80 text-[14px] tracking-wide">
                        {item.value}
                      </p>
                      <p className="font-serif text-white/60 text-[12px] mt-1">
                        {item.note}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 右側：Web予約フォーム */}
          <div className="bg-[#1a1a1a] border border-[#d4af37]/20 p-8">
            <h3 className="font-serif text-[24px] text-[#d4af37] tracking-wider mb-8 text-center">
              Web予約フォーム
            </h3>

            {submitted ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-[#d4af37] rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg
                    className="w-8 h-8 text-black"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
                <h4 className="font-serif text-white text-[20px] tracking-wider mb-4">
                  ご予約を承りました
                </h4>
                <p className="font-serif text-white/80 text-[14px] tracking-wide leading-relaxed">
                  担当者よりお電話にてご連絡いたします。
                  <br />
                  お楽しみにお待ちください。
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className={labelClass}>
                      お名前 <span className="text-red-400">*</span>
                    </label>
                    <div className="relative">
                      <User size={18} className={iconLeftClass} />
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className={inputBaseClass}
                        placeholder="お名前をご入力ください"
                      />
                    </div>
                  </div>

                  <div>
                    <label className={labelClass}>
                      電話番号 <span className="text-red-400">*</span>
                    </label>
                    <div className="relative">
                      <Phone size={18} className={iconLeftClass} />
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        className={inputBaseClass}
                        placeholder="090-1234-5678"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className={labelClass}>メールアドレス</label>
                  <div className="relative">
                    <Mail size={18} className={iconLeftClass} />
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className={inputBaseClass}
                      placeholder="example@email.com"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className={labelClass}>来店希望日</label>
                    <div className="relative">
                      <Calendar size={18} className={iconLeftClass} />
                      <input
                        type="date"
                        name="visitDate"
                        value={formData.visitDate}
                        onChange={handleChange}
                        className={inputBaseClass}
                      />
                    </div>
                  </div>

                  <div>
                    <label className={labelClass}>来店希望時間</label>
                    <div className="relative">
                      <Clock size={18} className={iconLeftClass} />
                      <select
                        name="visitTime"
                        value={formData.visitTime}
                        onChange={handleChange}
                        className={inputBaseClass}
                      >
                        <option value="" className="bg-[#0f0f0f]">
                          時間をお選びください
                        </option>
                        {TIME_SLOTS.map((time) => (
                          <option
                            key={time}
                            value={time}
                            className="bg-[#0f0f0f]"
                          >
                            {time}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                <div>
                  <label className={labelClass}>人数</label>
                  <div className="relative">
                    <Users size={18} className={iconLeftClass} />
                    <select
                      name="guests"
                      value={formData.guests}
                      onChange={handleChange}
                      className={inputBaseClass}
                    >
                      {[1, 2, 3, 4, 5, 6].map((num) => (
                        <option
                          key={num}
                          value={num.toString()}
                          className="bg-[#0f0f0f]"
                        >
                          {num}名
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className={labelClass}>ご要望・メッセージ</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    className="w-full px-4 py-3 bg-[#0f0f0f] border border-[#d4af37]/30 text-white placeholder-white/40 focus:outline-none focus:border-[#d4af37] transition-all duration-200 resize-none font-serif"
                    placeholder="ご要望やご質問がございましたらお聞かせください"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 text-[16px]"
                >
                  {isSubmitting ? (
                    <span className="flex items-center justify-center gap-2">
                      <span className="w-5 h-5 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                      送信中...
                    </span>
                  ) : (
                    "予約を送信する"
                  )}
                </Button>

                <p className="font-serif text-white/60 text-[12px] text-center leading-relaxed tracking-wide">
                  送信いただいた内容を確認の上、担当者よりお電話いたします。
                  <br />
                  お急ぎの場合は直接お電話でご連絡ください。
                </p>
              </form>
            )}
          </div>
        </div>
      </Container>
    </Section>
  );
}
