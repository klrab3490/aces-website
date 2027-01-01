import { Stagger, StaggerItem } from "@/components/motion/reveal";
import { achievements } from "@/data/achievements";
import { getIcon } from "@/lib/icons";

export default function AchievementCard() {
  return (
    <Stagger className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {achievements.map(({ title, detail, icon, year }) => {
        const Icon = getIcon(icon);
        return (
          <StaggerItem key={title}>
            <div className="relative h-full overflow-hidden rounded-2xl border bg-card p-6">
              <div className="absolute -top-10 -right-10 size-32 rounded-full bg-primary/10 blur-2xl" />
              <div className="relative flex items-start justify-between">
                <span className="grid size-11 place-items-center rounded-xl bg-gradient-to-br from-primary to-[oklch(0.6_0.2_300)] text-primary-foreground shadow-sm">
                  <Icon className="size-5" />
                </span>
                <span className="text-xs font-medium text-muted-foreground">{year}</span>
              </div>
              <h3 className="relative mt-5 font-semibold">{title}</h3>
              <p className="relative mt-1 text-sm text-muted-foreground">{detail}</p>
            </div>
          </StaggerItem>
        );
      })}
    </Stagger>
  );
}
