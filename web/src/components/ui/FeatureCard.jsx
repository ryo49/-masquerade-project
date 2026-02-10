/**
 * 特徴カード（SRP: アイコン＋タイトル＋説明の表示のみ）
 * OCP: icon に任意の React ノード。MUI 非依存（Tailwind）。
 */
export default function FeatureCard({
  icon,
  title,
  description,
  children,
  className = "",
  ...rest
}) {
  return (
    <div className={`text-center ${className}`.trim()} {...rest}>
      {icon != null && (
        <div className="w-16 h-16 bg-[#d4af37]/10 rounded-full flex items-center justify-center mx-auto mb-4">
          {icon}
        </div>
      )}
      {title != null && title !== "" && (
        <h4 className="font-serif text-[18px] text-[#d4af37] tracking-wider mb-3">
          {title}
        </h4>
      )}
      {description != null && description !== "" && (
        <p className="font-serif text-[14px] text-white/80 leading-[1.6] tracking-wide">
          {description}
        </p>
      )}
      {children}
    </div>
  );
}
