/**
 * 共通ボタン（SRP: ボタン表示と variant 適用のみ）
 * OCP/LSP: variant で差し替え可能。MUI 非依存（Tailwind）。
 */
const variantClasses = {
  primary:
    "bg-[#d4af37] text-black font-serif font-bold tracking-wider hover:bg-[#b8941f] transition-all duration-300",
  secondary:
    "bg-[#d4af37]/10 text-[#d4af37] border border-[#d4af37]/40 font-serif font-semibold tracking-wider hover:bg-[#d4af37]/20 transition-all duration-300",
  outlined:
    "bg-transparent border border-[#d4af37] text-[#d4af37] font-serif font-semibold tracking-wider hover:bg-[#d4af37]/10 transition-all duration-300",
};

export default function Button({
  variant = "primary",
  children,
  className = "",
  ...rest
}) {
  return (
    <button
      type="button"
      className={`inline-flex items-center justify-center px-10 py-4 text-[14px] disabled:opacity-50 disabled:cursor-not-allowed ${variantClasses[variant] ?? variantClasses.primary} ${className}`.trim()}
      {...rest}
    >
      {children}
    </button>
  );
}
