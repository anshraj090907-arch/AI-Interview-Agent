type IconName =
  | "arrow-right" | "arrow-up-right" | "clock" | "mic" | "square"
  | "forward" | "spark" | "rotate";

export function Icon({ name }: { name: IconName }) {
  const common = { width: 17, height: 17, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  if (name === "arrow-right") return <svg {...common}><path d="M4 12h15"/><path d="m13 6 6 6-6 6"/></svg>;
  if (name === "arrow-up-right") return <svg {...common}><path d="M7 17 17 7"/><path d="M7 7h10v10"/></svg>;
  if (name === "clock") return <svg {...common}><circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/></svg>;
  if (name === "mic") return <svg {...common}><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M6 11a6 6 0 0 0 12 0M12 17v4M9 21h6"/></svg>;
  if (name === "square") return <svg {...common}><rect x="7" y="7" width="10" height="10" rx="2"/></svg>;
  if (name === "forward") return <svg {...common}><path d="M6 6v12l10-6z"/><path d="M18 6v12"/></svg>;
  if (name === "rotate") return <svg {...common}><path d="M20 11a8 8 0 0 0-14.8-4L3 10"/><path d="M3 5v5h5"/><path d="M4 13a8 8 0 0 0 14.8 4L21 14"/><path d="M21 19v-5h-5"/></svg>;
  return <svg {...common}><path d="m12 3 1.6 5.4L19 10l-5.4 1.6L12 17l-1.6-5.4L5 10l5.4-1.6z"/></svg>;
}