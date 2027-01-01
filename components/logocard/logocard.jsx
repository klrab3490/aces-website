import { Bot, Brush, Camera, Code2, ShieldCheck, Smartphone, Trophy } from "lucide-react";
import { Stagger, StaggerItem } from "@/components/motion/reveal";

const clubs = [
  { name: "Media Cell", icon: Camera },
  { name: "AI/ML Club", icon: Bot },
  { name: "Android Club", icon: Smartphone },
  { name: "Software Club", icon: Code2 },
  { name: "Cyber Security Club", icon: ShieldCheck },
  { name: "Sports Club", icon: Trophy },
  { name: "Arts Club", icon: Brush },
];

export default function LogoCard() {
  return (
    <Stagger className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
      {clubs.map(({ name, icon: Icon }) => (
        <StaggerItem key={name}>
          <div className="group flex h-full items-center gap-3 rounded-xl border bg-card p-4 transition-all hover:-translate-y-0.5 hover:border-primary/50 hover:shadow-md">
            <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
              <Icon className="size-5" />
            </span>
            <span className="text-sm font-medium">
              <span className="block text-xs text-muted-foreground">ACES</span>
              {name}
            </span>
          </div>
        </StaggerItem>
      ))}
    </Stagger>
  );
}
