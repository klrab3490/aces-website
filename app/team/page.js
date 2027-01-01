import TeamCard from "@/components/team/teamcard";
import { PageHeader } from "@/components/page-header";

export const metadata = {
  title: "Team",
  description: "The student team behind ACES.",
};

export default function TeamPage() {
  return (
    <>
      <PageHeader eyebrow="People" title="Meet the team" description="The students who run ACES events, clubs and this website." />
      <TeamCard />
    </>
  );
}
