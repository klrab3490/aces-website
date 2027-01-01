import Image from "next/image";
import { CalendarDays } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { GeneratedCover } from "@/components/generated-cover";
import { Stagger, StaggerItem } from "@/components/motion/reveal";

const categoryIcon = {
  Competition: "Trophy",
  Sports: "Trophy",
  Talk: "GraduationCap",
  Workshop: "Code2",
  Fest: "Award",
  Visit: "Briefcase",
};

export function EventList({ events }) {
  return (
    <Stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {events.map((e) => (
        <StaggerItem key={e.slug}>
          <article className="group flex h-full flex-col overflow-hidden rounded-2xl border bg-card transition-all hover:-translate-y-1 hover:shadow-lg">
            <div className="relative aspect-[4/3] overflow-hidden border-b">
              {e.image ? (
                <Image
                  src={e.image}
                  alt={`${e.title} poster`}
                  fill
                  placeholder={typeof e.image === "object" ? "blur" : "empty"}
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
              ) : (
                <GeneratedCover
                  seed={e.slug}
                  icon={categoryIcon[e.category]}
                  label={e.category}
                  className="size-full"
                />
              )}
              <Badge className="absolute top-3 left-3 shadow-sm">{e.category}</Badge>
            </div>
            <div className="flex flex-1 flex-col p-5">
              <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <CalendarDays className="size-3.5" /> {e.dateLabel}
              </p>
              <h3 className="mt-2 leading-snug font-semibold">{e.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{e.description}</p>
            </div>
          </article>
        </StaggerItem>
      ))}
    </Stagger>
  );
}
