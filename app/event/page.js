import { eventsJsonLd, pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/json-ld";
import Gallery from "@/components/event/highlight/gallery";
import { EventList } from "@/components/event/event-list";
import { PageHeader, SectionHeading } from "@/components/page-header";
import { Reveal } from "@/components/motion/reveal";

import { getEvents } from "@/lib/content";

export const metadata = pageMetadata({
  title: "Events",
  description:
    "Workshops, talks, competitions, sports and celebrations organised by ACES, the CSE association of Sahrdaya College of Engineering & Technology.",
  path: "/event",
});

export default async function EventsPage() {
  const events = await getEvents();

  return (
    <>
      <JsonLd data={eventsJsonLd(events)} />
      <PageHeader
        eyebrow="Events"
        title="Learn, build and compete together"
        description="Workshops, competitions, talks and celebrations run by the ACES association."
      />

      <section className="pb-16">
        <SectionHeading eyebrow="Gallery" title="Event highlights" />
        <Reveal>
          <Gallery events={events} />
        </Reveal>
      </section>

      <section className="py-16">
        <SectionHeading eyebrow="Archive" title="All events" />
        <EventList events={events} />
      </section>
    </>
  );
}
