import { Heart, Star, Crown, Phone } from "lucide-react";
import { Section, Container, SectionTitle, FeatureCard, Button } from "./ui";

const BENEFITS = [
  {
    icon: <Crown size={28} className="text-[#d4af37]" />,
    title: "高収入保証",
    description: "業界最高水準の高収入をお約束します",
    detail: "日給5万円以上可能",
  },
  {
    icon: <Star size={28} className="text-[#d4af37]" />,
    title: "充実サポート",
    description: "未経験者も安心の研修システム",
    detail: "先輩ホステスが丁寧指導",
  },
  {
    icon: <Heart size={28} className="text-[#d4af37]" />,
    title: "働きやすい環境",
    description: "アットホームな職場環境",
    detail: "自由出勤制・送り完備",
  },
];

const RECRUIT_ITEMS = [
  {
    label: "募集職種",
    items: ["・ホステス（コンパニオン）", "・ボーイ（サービススタッフ）"],
  },
  {
    label: "応募資格",
    items: [
      "・18歳以上（高校生不可）",
      "・週2日以上出勤可能な方",
      "・接客にやりがいを感じられる方",
    ],
  },
  {
    label: "勤務時間",
    items: ["20:00 - 0:00（自由出勤制）"],
  },
  {
    label: "給与",
    subItems: [
      { role: "ホステス", lines: ["時給 3,000円〜 + 各種バック", "日給5万円以上も可能"] },
      { role: "ボーイ", lines: ["時給 1,500円〜"] },
    ],
  },
  {
    label: "待遇・福利厚生",
    items: [
      "・送り完備（専用車での送迎）",
      "・ドレス・ヘアメイク無料",
      "・研修制度充実",
      "・日払い・週払い対応",
    ],
  },
];

const cardClassName =
  "bg-[#1a1a1a] border border-[#d4af37]/20 p-8 hover:border-[#d4af37]/40 transition-all duration-300";

export default function RecruitSection() {
  return (
    <Section id="recruit" variant="gradientAlt">
      <Container>
        <SectionTitle
          title="RECRUIT"
          subtitle="共に働く仲間を募集しています"
        />

        {/* メインメッセージ */}
        <div className="text-center mb-16">
          <div className="max-w-[800px] mx-auto">
            <h3 className="font-serif text-[clamp(24px,4vw,36px)] text-[#d4af37] tracking-wider mb-8 leading-[1.4]">
              あなたらしく輝ける場所で
              <br />
              新しいスタートを
            </h3>
            <p className="font-serif text-[16px] lg:text-[18px] text-white/90 leading-[1.8] tracking-wide">
              MASQUERADEでは、お客様に最高のおもてなしを提供してくださる女性スタッフを募集しています。
              <br />
              未経験の方も大歓迎。充実した研修制度とサポート体制で、あなたの成長をしっかりとバックアップいたします。
            </p>
          </div>
        </div>

        {/* 特徴・魅力 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {BENEFITS.map((benefit) => (
            <FeatureCard
              key={benefit.title}
              icon={benefit.icon}
              title={benefit.title}
              description={benefit.description}
              className={cardClassName}
            >
              <div className="font-serif text-[14px] text-white/70 tracking-wide mt-4">
                {benefit.detail}
              </div>
            </FeatureCard>
          ))}
        </div>

        {/* 募集要項 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <div className="bg-[#1a1a1a] border border-[#d4af37]/20 p-8">
              <h3 className="font-serif text-[24px] text-[#d4af37] tracking-wider mb-8">
                募集要項
              </h3>

              <div className="space-y-6">
                {RECRUIT_ITEMS.map((item) => (
                  <div
                    key={item.label}
                    className={
                      item.label === "待遇・福利厚生"
                        ? ""
                        : "border-b border-white/10 pb-4"
                    }
                  >
                    <h4 className="font-serif text-[16px] text-white mb-2 tracking-wide">
                      {item.label}
                    </h4>
                    {item.items && (
                      <div className={item.label === "待遇・福利厚生" ? "space-y-1" : "space-y-2"}>
                        {item.items.map((line) => (
                          <p
                            key={line}
                            className="font-serif text-white/80 text-[14px] tracking-wide"
                          >
                            {line}
                          </p>
                        ))}
                      </div>
                    )}
                    {item.subItems && (
                      <div className="space-y-3">
                        {item.subItems.map((sub) => (
                          <div key={sub.role}>
                            <p className="font-serif text-[#d4af37] text-[14px] tracking-wide mb-1">
                              {sub.role}
                            </p>
                            {sub.lines.map((line) => (
                              <p
                                key={line}
                                className="font-serif text-white/80 text-[14px] tracking-wide"
                              >
                                {line}
                              </p>
                            ))}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 右側：応募・問い合わせ */}
          <div className="space-y-8">
            <div className="bg-gradient-to-b from-[#2a241a] to-[#1a1a1a] border border-[#d4af37] p-8">
              <h3 className="font-serif text-[24px] text-[#d4af37] tracking-wider mb-6 text-center">
                応募・お問い合わせ
              </h3>

              <div className="text-center mb-8">
                <p className="font-serif text-white/90 text-[16px] tracking-wide leading-relaxed mb-6">
                  まずはお気軽にお電話ください。
                  <br />
                  面接や体験入店のご相談も承ります。
                </p>

                <div className="mb-6">
                  <div className="font-serif text-[14px] text-[#d4af37] tracking-wider mb-2">
                    面接・応募専用ダイヤル
                  </div>
                  <div className="font-serif text-[32px] text-white font-bold tracking-wide mb-2">
                    0761-20-2022
                  </div>
                  <div className="font-serif text-[14px] text-white/70 tracking-wide">
                    受付時間：15:00 - 24:00
                  </div>
                </div>

                <a href="tel:0761-20-2022" className="block">
                  <Button
                    variant="primary"
                    className="w-full py-4 text-[16px] gap-2"
                  >
                    <Phone size={20} />
                    今すぐ応募する
                  </Button>
                </a>

                <div className="text-[12px] text-white/60 font-serif tracking-wide">
                  ※ 面接は随時受け付けております
                </div>
              </div>
            </div>

            {/* 体験入店案内 */}
            <div className="bg-[#1a1a1a] border border-[#d4af37]/20 p-8">
              <h4 className="font-serif text-[20px] text-[#d4af37] tracking-wider mb-4 text-center">
                体験入店について
              </h4>

              <div className="space-y-4 text-center">
                <p className="font-serif text-white/90 text-[14px] tracking-wide leading-relaxed">
                  いきなりお仕事を始めるのが不安な方は、
                  <br />
                  まずは体験入店からスタートできます。
                </p>

                <div className="bg-[#0f0f0f] p-4 rounded">
                  <div className="font-serif text-[#d4af37] text-[16px] tracking-wider mb-2">
                    体験入店保証
                  </div>
                  <div className="font-serif text-white text-[20px] font-bold">
                    ¥10,000
                  </div>
                  <div className="font-serif text-white/70 text-[12px] mt-1">
                    （3時間勤務）
                  </div>
                </div>

                <div className="pt-4 border-t border-white/10">
                  <p className="font-serif text-[12px] text-white/70 tracking-wide leading-relaxed">
                    ※ 体験入店時もドレス貸し出し・送りサービスあり
                    <br />※ 当日現金でお支払いします
                  </p>
                </div>
              </div>
            </div>

            <div className="text-center">
              <Button variant="outlined" className="px-8 py-3 text-[14px]">
                よくある質問を見る
              </Button>
            </div>
          </div>
        </div>

        {/* 最終メッセージ */}
        <div className="mt-16 pt-12 border-t border-[#d4af37]/20 text-center">
          <div className="max-w-[700px] mx-auto">
            <h3 className="font-serif text-[24px] text-[#d4af37] tracking-wider mb-6">
              一緒に素敵な時間を創りませんか？
            </h3>
            <p className="font-serif text-white/80 text-[16px] leading-[1.7] tracking-wide">
              MASQUERADEでは、お客様に心から喜んでいただける接客を大切にしています。
              あなたの笑顔と心遣いで、特別な時間を一緒に創り上げましょう。
              お気軽にお電話ください。スタッフ一同、お待ちしております。
            </p>
          </div>
        </div>
      </Container>
    </Section>
  );
}
