/**
 * セクションラッパー（SRP: id・背景・余白の制御のみ）
 * OCP: variant で背景を切り替え。MUI 非依存（Tailwind）。
 */
const variantClasses = {
  default: "bg-black",
  gradient: "bg-gradient-to-b from-black to-[#1a1a1a]",
  gradientAlt: "bg-gradient-to-b from-[#1a1a1a] to-black",
};

export default function Section({
  id,
  variant = "default",
  children,
  component: Component = "section",
  className = "",
  ...rest
}) {
  return (
    <Component
      id={id}
      className={`py-20 ${variantClasses[variant] ?? variantClasses.default} ${className}`.trim()}
      {...rest}
    >
      {children}
    </Component>
  );
}
