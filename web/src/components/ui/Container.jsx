/**
 * 共通コンテナ（SRP: 最大幅・水平パディングの制御のみ）
 * OCP: className でスタイル追加可能。MUI 非依存（Tailwind）。
 */
export default function Container({ children, component: Component = "div", className = "", ...rest }) {
  return (
    <Component
      className={`max-w-[1280px] mx-auto px-6 md:px-12 lg:px-20 ${className}`.trim()}
      {...rest}
    >
      {children}
    </Component>
  );
}
