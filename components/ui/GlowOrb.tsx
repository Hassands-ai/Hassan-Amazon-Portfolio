type GlowOrbProps = {
  color?: "blue" | "cyan" | "orange" | "violet";
  size?: "small" | "medium" | "large";
  position?: string;
  className?: string;
};

export default function GlowOrb({
  color = "blue",
  size = "medium",
  position = "",
  className = "",
}: GlowOrbProps) {
  const colors = {
    blue: "bg-blue-600/15",
    cyan: "bg-cyan-400/10",
    orange: "bg-orange-400/10",
    violet: "bg-violet-500/10",
  };

  const sizes = {
    small: "h-32 w-32 blur-[70px]",
    medium: "h-64 w-64 blur-[100px]",
    large: "h-[420px] w-[420px] blur-[140px]",
  };

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute rounded-full ${colors[color]} ${sizes[size]} ${position} ${className}`}
    />
  );
}