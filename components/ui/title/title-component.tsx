export default function TitleComponent({ children, className }: { children: string; className?: string }) {
  if (!children) return null;
  return  <h1 className={`font-display text-4xl ${className || ""}`}>{children}</h1>
}