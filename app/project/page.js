import ProjectCard from "@/components/project/projectcard";
import { PageHeader } from "@/components/page-header";

export const metadata = {
  title: "Projects",
  description: "Projects built by students of the CSE department.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Showcase"
        title="Student projects"
        description="Real software built by ACES members, from library tools to civic-tech platforms."
      />
      <ProjectCard />
    </>
  );
}
