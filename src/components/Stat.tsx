type StatProps = {
  value: string;
  label: string;
  /** Which side of the number the diagonal rule sits on. */
  divider: "left" | "right";
  /** Tilt of that rule — the three stats fan around the frame. */
  tilt: "up" | "down";
  align: "left" | "right";
  /** Absolute placement within the hero. */
  className: string;
};

export default function Stat({ value, label, divider, tilt, align, className }: StatProps) {
  const rule = (
    <span
      className={`hidden h-px w-24 bg-white/40 md:block ${
        tilt === "up" ? "rotate-[20deg]" : "rotate-[-20deg]"
      }`}
    />
  );

  return (
    <div className={`absolute ${className}`}>
      <div
        className={`flex items-center gap-3 ${align === "right" ? "justify-end" : ""}`}
      >
        {divider === "left" && rule}
        <span className="text-4xl font-medium tracking-tight md:text-5xl">{value}</span>
        {divider === "right" && rule}
      </div>
      <p
        className={`mt-1 text-xs text-white/70 md:text-sm ${
          align === "right" ? "text-right" : ""
        }`}
      >
        {label}
      </p>
    </div>
  );
}
