import ProjectCard from "@/components/project/projectcard";
import { PageHeader } from "@/components/page-header";

import { getProjects } from "@/lib/content";

export const metadata = {
  title: "Projects",
  description: "Projects built by students of the CSE department.",
};

export default async function ProjectsPage() {
  const projects = await getProjects();

  return (
    <>
      <PageHeader
        eyebrow="Showcase"
        title="Student projects"
        description="Real software built by ACES members, from library tools to civic-tech platforms."
      />
      <ProjectCard projects={projects} />
    </>
  );
}
