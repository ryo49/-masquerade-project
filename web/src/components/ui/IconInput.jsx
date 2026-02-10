/**
 * アイコン付き入力のラッパー（SRP: アイコン＋入力のレイアウトのみ）
 * OCP: icon と children で組み合わせ可能。MUI 非依存（Tailwind）。
 */
export default function IconInput({ icon, children, className = "", ...rest }) {
  return (
    <div className={`flex items-center gap-3 ${className}`.trim()} {...rest}>
      {icon != null && <div className="flex-shrink-0">{icon}</div>}
      <div className="flex-1 min-w-0">{children}</div>
    </div>
  );
}
