export default function Diamond({ className = "" }: { className?: string }) {
  return (
    <span
      className={`inline-block h-1.5 w-1.5 rotate-45 border border-terracotta ${className}`}
    />
  );
}
