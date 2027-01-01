import { getIcon } from "@/lib/icons";
import { cn } from "@/lib/utils";

// Stable hue per string so each cover keeps its colour between builds.
const hueFor = (seed) => {
  let h = 0;
  for (const ch of seed) h = (h * 31 + ch.charCodeAt(0)) % 360;
  return 230 + (h % 90); // indigo → violet → pink range, on brand
};

/** Decorative cover for items that have no image. */
export function GeneratedCover({ seed, icon, label, className }) {
  const Icon = getIcon(icon);
  const hue = hueFor(seed);

  return (
    <div
      aria-hidden
      className={cn("relative grid place-items-center overflow-hidden", className)}
      style={{
        background: `radial-gradient(circle at 20% 20%, oklch(0.75 0.15 ${hue}) 0%, transparent 55%),
          radial-gradient(circle at 80% 90%, oklch(0.55 0.2 ${hue + 30}) 0%, transparent 60%),
          oklch(0.35 0.12 ${hue})`,
      }}
    >
      <div className="bg-grid absolute inset-0 opacity-40 [--foreground:white]" />
      <div className="relative flex flex-col items-center gap-2 text-white">
        <span className="grid size-14 place-items-center rounded-2xl bg-white/15 ring-1 ring-white/25 backdrop-blur">
          <Icon className="size-7" />
        </span>
        {label && <span className="text-xs font-medium tracking-widest uppercase opacity-80">{label}</span>}
      </div>
    </div>
  );
}
