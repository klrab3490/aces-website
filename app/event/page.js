import { Code2, LayoutTemplate, Rocket } from "lucide-react";
import Gallery from "@/components/event/highlight/gallery";
import { PageHeader, SectionHeading } from "@/components/page-header";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";

export const metadata = {
  title: "Events",
  description: "Event highlights and past events organised by ACES.",
};

const events = [
  { title: "Front-End Web Development", icon: LayoutTemplate },
  { title: "Upwarp", icon: Rocket },
  { title: "Coding Competition", icon: Code2 },
];

export default function EventsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Events"
        title="Learn, build and compete together"
        description="Workshops, competitions and celebrations run by the ACES association."
      />

      <section className="pb-16">
        <SectionHeading eyebrow="Gallery" title="Event highlights" />
        <Reveal>
          <Gallery />
        </Reveal>
      </section>

      <section className="py-16">
        <SectionHeading eyebrow="Archive" title="Events" />
        <Stagger className="grid gap-4 md:grid-cols-3">
          {events.map(({ title, icon: Icon }, i) => (
            <StaggerItem key={title}>
              <div className="group relative h-full overflow-hidden rounded-2xl border bg-card p-6 transition-all hover:-translate-y-1 hover:shadow-lg">
                <span className="absolute top-4 right-5 font-heading text-5xl font-bold text-muted/80 transition-colors group-hover:text-primary/15">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="grid size-11 place-items-center rounded-xl bg-primary/10 text-primary">
                  <Icon className="size-5" />
                </span>
                <h3 className="mt-6 text-lg font-semibold">{title}</h3>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </section>
    </>
  );
}
