import TeamCard from "@/components/team/teamcard";
import { PageHeader } from "@/components/page-header";

import { getTeam } from "@/lib/content";

export const metadata = {
  title: "Team",
  description: "The student team behind ACES.",
};

export default async function TeamPage() {
  const team = await getTeam();

  return (
    <>
      <PageHeader
        eyebrow="People"
        title="Meet the team"
        description="The students who run ACES events, clubs and this website."
      />
      <TeamCard team={team} />
    </>
  );
}
