type VisualGridProps = {
  variant?: "dark" | "light";
  size?: "small" | "medium" | "large";
  opacity?: "low" | "medium" | "high";
  className?: string;
};

export default function VisualGrid({
  variant = "dark",
  size = "medium",
  opacity = "low",
  className = "",
}: VisualGridProps) {
  const sizeMap = {
    small: "background-size-[32px_32px]",
    medium: "background-size-[64px_64px]",
    large: "background-size-[96px_96px]",
  };

  const opacityMap = {
    low: "opacity-30",
    medium: "opacity-50",
    high: "opacity-80",
  };

  const color =
    variant === "dark"
      ? "rgba(255,255,255,0.055)"
      : "rgba(10,11,13,0.055)";

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 ${sizeMap[size]} ${opacityMap[opacity]} ${className}`}
      style={{
        backgroundImage: `
          linear-gradient(${color} 1px, transparent 1px),
          linear-gradient(90deg, ${color} 1px, transparent 1px)
        `,
      }}
    />
  );
}