import { pageMetadata } from "@/lib/seo";
import ProjectCard from "@/components/project/projectcard";
import { PageHeader } from "@/components/page-header";

import { getProjects } from "@/lib/content";

export const metadata = pageMetadata({
  title: "Projects",
  description:
    "Web, mobile and AI projects built by Computer Science and Engineering students at Sahrdaya College, with live demos and source code.",
  path: "/project",
});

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
