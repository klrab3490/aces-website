import { JsonLd } from "@/components/json-ld";
import { organizationJsonLd } from "@/lib/seo";
import { site } from "@/lib/site";
import { CalendarDays, GraduationCap, Lightbulb, Users } from "lucide-react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Hero } from "@/components/home/hero";
import { Stats } from "@/components/home/stats";
import ProjectCard from "@/components/project/projectcard";
import { Button } from "@/components/ui/button";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/page-header";
import EventCard from "@/components/eventcard/eventcard";
import LogoCard from "@/components/logocard/logocard";
import AchievementCard from "@/components/achievementcard/achievement";

import { getAchievements, getClubs, getEvents, getProjects, getStats } from "@/lib/content";

export const metadata = {
  title: { absolute: site.title },
  alternates: { canonical: "/" },
};

const pillars = [
  {
    icon: Lightbulb,
    title: "Technical growth",
    text: "Workshops, seminars and competitions on the latest technologies.",
  },
  {
    icon: GraduationCap,
    title: "Industry exposure",
    text: "Industrial visits and talks that connect classrooms to careers.",
  },
  { icon: Users, title: "Soft skills", text: "Events that build confidence, teamwork and leadership." },
  {
    icon: CalendarDays,
    title: "Community",
    text: "Technical, cultural and social-welfare activities all year round.",
  },
];

export default async function Home() {
  const [stats, events, clubs, achievements, projects] = await Promise.all([
    getStats(),
    getEvents(),
    getClubs(),
    getAchievements(),
    getProjects(),
  ]);

  return (
    <>
      <JsonLd data={organizationJsonLd()} />
      <Hero />

      <Reveal className="-mt-8">
        <Stats stats={stats} />
      </Reveal>

      <section className="py-16">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
          <div>
            <SectionHeading eyebrow="About" title="A platform for every CSE student" className="mb-6" />
            <Reveal delay={0.1}>
              <p className="text-lg leading-relaxed text-muted-foreground">
                ACES is the official association of the Department of Computer Science and Engineering,
                Sahrdaya College of Engineering and Technology, Kodakara. It gives students a platform to
                showcase their talents and develop their technical skills through technical and non-technical
                events, workshops, seminars and industrial visits, along with activities that build soft
                skills and give back to society.
              </p>
            </Reveal>
          </div>
          <Stagger className="grid gap-4 sm:grid-cols-2">
            {pillars.map(({ icon: Icon, title, text }) => (
              <StaggerItem key={title}>
                <div className="h-full rounded-2xl border bg-card p-5">
                  <Icon className="size-5 text-primary" />
                  <h3 className="mt-3 font-semibold">{title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{text}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="py-16">
        <SectionHeading eyebrow="Recent" title="Latest events" />
        <Reveal>
          <EventCard events={events} />
        </Reveal>
      </section>

      <section className="py-16">
        <SectionHeading
          eyebrow="Groups"
          title="Clubs & cells"
          description="Find your people. Each club runs its own sessions, projects and events."
        />
        <LogoCard clubs={clubs} />
      </section>

      <section className="py-16">
        <SectionHeading eyebrow="Proud moments" title="Department achievements" />
        <AchievementCard achievements={achievements} />
      </section>

      <section className="py-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading eyebrow="Showcase" title="Featured projects" className="mb-0" />
          <Button variant="outline" render={<Link href="/project" />} nativeButton={false}>
            All projects <ArrowRight data-icon="inline-end" />
          </Button>
        </div>
        <div className="mt-8">
          <ProjectCard projects={projects} limit={3} />
        </div>
      </section>
    </>
  );
}
