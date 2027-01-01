import { pageMetadata } from "@/lib/seo";
import TeamCard from "@/components/team/teamcard";
import { PageHeader } from "@/components/page-header";

import { getTeam } from "@/lib/content";

export const metadata = pageMetadata({
  title: "Team",
  description:
    "Meet the student team that runs ACES, the CSE association of Sahrdaya College of Engineering & Technology.",
  path: "/team",
});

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
