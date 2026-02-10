/**
 * セクション見出し（SRP: 見出し＋サブタイトル＋区切り線の表示のみ）
 * ISP: title, subtitle, align のみ。MUI 非依存（Tailwind）。
 */
export default function SectionTitle({
  title,
  subtitle,
  align = "center",
  className = "",
  ...rest
}) {
  const alignClass = align === "center" ? "text-center mx-auto" : "text-left";
  return (
    <div className={`mb-16 ${alignClass} ${className}`.trim()} {...rest}>
      <div className={`w-24 h-[1px] bg-[#d4af37] mb-6 ${align === "center" ? "mx-auto" : ""}`} />
      <h2 className="font-serif text-[clamp(32px,5vw,48px)] text-white tracking-wider mb-4">
        {title}
      </h2>
      {subtitle != null && subtitle !== "" && (
        <p className={`font-serif text-[16px] text-white/70 tracking-wide max-w-[600px] ${align === "center" ? "mx-auto" : ""}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
