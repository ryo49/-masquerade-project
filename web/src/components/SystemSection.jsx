import { Section, Container, SectionTitle } from "./ui";

const SET_CHARGES = [
  { label: "1名様", price: "¥5,000", badge: null },
  { label: "2名様", price: "¥4,000", badge: null },
  { label: "3～4名様", price: "¥3,000", badge: "団体様割引" },
  { label: "5名様以上", price: "¥2,000", badge: "団体様割引" },
];

const GUEST_DRINKS = [
  { name: "飲み放題", detail: "生ビール・ハイボール・焼酎・水割り・サワー類", highlight: true },
  { name: "シャンパン（ボトル）", price: "¥15,000〜", highlight: false },
  { name: "ワイン（ボトル）", price: "¥8,000〜", highlight: false },
];

const LADY_DRINKS = [
  { name: "ソフトドリンク", price: "¥1,000" },
  { name: "ビール・サワー", price: "¥1,500" },
  { name: "カクテル", price: "¥2,000" },
  { name: "シャンパン（グラス）", price: "¥3,000" },
  { name: "同伴出勤", price: "¥5,000" },
];

const NOTICES = [
  "・表示価格は全て税込みです",
  "・お支払いは現金・クレジットカードをご利用いただけます",
  "・ご予約のキャンセルは当日18時までにご連絡ください",
  "・20歳未満の方のご入店はお断りしております",
  "・ご同伴の女性のお客様は入場料無料です",
];

export default function SystemSection() {
  return (
    <Section id="system" variant="gradientAlt">
      <Container>
        <SectionTitle
          title="SYSTEM"
          subtitle="明確な料金システムで、安心してお楽しみいただけます"
        />

        {/* 特徴説明 */}
        <div className="text-center mb-16">
          <div className="bg-gradient-to-r from-[#d4af37]/20 to-[#d4af37]/10 border border-[#d4af37]/30 p-8 max-w-[800px] mx-auto">
            <h3 className="font-serif text-[24px] text-[#d4af37] tracking-wider mb-4">
              時間制限なしのシステム
            </h3>
            <p className="font-serif text-white/90 text-[16px] leading-relaxed tracking-wide mb-4">
              次の店内ご予約が入るまでは、時間は無制限となっております！
            </p>
            <div className="text-[14px] text-white/70 space-y-2">
              <p>※ 店内予約混雑時は時間制となります</p>
              <p>※ ご同伴の女性のお客様は無料！</p>
              <p>※ 店内最大50名様までご利用可能</p>
            </div>
          </div>
        </div>

        {/* セット料金 */}
        <div className="mb-16">
          <h3 className="font-serif text-[28px] text-[#d4af37] tracking-wider text-center mb-12">
            SET CHARGES
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {SET_CHARGES.map((item) => (
              <div
                key={item.label}
                className={
                  item.badge
                    ? "bg-gradient-to-b from-[#3a3023] to-[#2a241a] border-2 border-[#d4af37] p-6 text-center relative"
                    : "bg-gradient-to-b from-[#2a2a2a] to-[#1a1a1a] border border-[#d4af37]/30 p-6 text-center"
                }
              >
                {item.badge && (
                  <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-[#d4af37] text-black px-3 py-1 text-[10px] font-serif tracking-wider">
                    {item.badge}
                  </div>
                )}
                <div className={`text-[20px] text-[#d4af37] font-serif tracking-wider mb-3 ${item.badge ? "mt-2" : ""}`}>
                  {item.label}
                </div>
                <div className="text-[32px] text-white font-serif font-bold">
                  {item.price}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ドリンク料金 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <h4 className="font-serif text-[20px] text-[#d4af37] tracking-wider mb-6 text-center">
              お客様ドリンク
            </h4>
            <div className="bg-[#1a1a1a] border border-[#d4af37]/20 p-6 space-y-4">
              {GUEST_DRINKS.map((row) =>
                row.highlight ? (
                  <div
                    key={row.name}
                    className="bg-[#d4af37]/10 border border-[#d4af37]/30 p-4 mb-4 text-center"
                  >
                    <div className="text-[#d4af37] font-serif text-[18px] tracking-wider mb-2">
                      {row.name}
                    </div>
                    <div className="text-white/90 text-[14px] font-serif">
                      {row.detail}
                    </div>
                  </div>
                ) : (
                  <div
                    key={row.name}
                    className="flex justify-between items-center border-b border-white/10 pb-2"
                  >
                    <span className="text-white font-serif">{row.name}</span>
                    <span className="text-[#d4af37]">{row.price}</span>
                  </div>
                )
              )}
            </div>
          </div>

          <div>
            <h4 className="font-serif text-[20px] text-[#d4af37] tracking-wider mb-6 text-center">
              女性ドリンク
            </h4>
            <div className="bg-[#1a1a1a] border border-[#d4af37]/20 p-6 space-y-4">
              {LADY_DRINKS.map((row) => (
                <div
                  key={row.name}
                  className={`flex justify-between items-center ${
                    row.name !== "同伴出勤" ? "border-b border-white/10 pb-2" : ""
                  }`}
                >
                  <span className="text-white font-serif">{row.name}</span>
                  <span className="text-[#d4af37]">{row.price}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 注意事項 */}
        <div className="mt-16 pt-8 border-t border-[#d4af37]/20">
          <h5 className="font-serif text-[18px] text-[#d4af37] tracking-wider mb-4 text-center">
            ご利用案内
          </h5>
          <div className="text-white/70 text-[14px] font-serif tracking-wide max-w-[800px] mx-auto space-y-2">
            {NOTICES.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
