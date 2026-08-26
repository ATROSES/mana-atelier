import Diamond from "./Diamond";

export default function Eyebrow({
  children,
  light = false,
}: {
  children: React.ReactNode;
  light?: boolean;
}) {
  return (
    <p
      className={`flex items-center gap-2.5 text-xs uppercase tracking-[0.25em] ${
        light ? "text-cream/70" : "text-terracotta"
      }`}
    >
      <Diamond />
      {children}
    </p>
  );
}
