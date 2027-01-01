import { Stagger, StaggerItem } from "@/components/motion/reveal";
import { clubs } from "@/data/clubs";
import { getIcon } from "@/lib/icons";

export default function LogoCard() {
  return (
    <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {clubs.map(({ name, icon, description }) => {
        const Icon = getIcon(icon);
        return (
          <StaggerItem key={name}>
            <div className="group h-full rounded-2xl border bg-card p-5 transition-all hover:-translate-y-0.5 hover:border-primary/50 hover:shadow-md">
              <span className="grid size-10 place-items-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <Icon className="size-5" />
              </span>
              <h3 className="mt-4 font-semibold">
                <span className="mr-1 text-xs font-medium text-muted-foreground">ACES</span>
                {name}
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">{description}</p>
            </div>
          </StaggerItem>
        );
      })}
    </Stagger>
  );
}
