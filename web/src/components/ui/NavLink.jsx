/**
 * ナビ用リンク（SRP: 1リンクの表示とホバー効果のみ）
 * ISP: href, label, onClick 等のみ。MUI 非依存（Tailwind）。
 */
export default function NavLink({ href, label, onClick, className = "", ...rest }) {
  return (
    <a
      href={href}
      onClick={onClick}
      className={`font-serif text-[14px] text-white hover:text-[#d4af37] relative group transition-all duration-300 tracking-wider ${className}`.trim()}
      {...rest}
    >
      {label}
      <span className="absolute bottom-[-4px] left-0 w-0 h-[1px] bg-[#d4af37] group-hover:w-full transition-all duration-300" />
    </a>
  );
}
