import { pageMetadata } from "@/lib/seo";
import FacultyCard from "@/components/faculty/facultycard";
import { PageHeader } from "@/components/page-header";

import { getFaculty } from "@/lib/content";

export const metadata = pageMetadata({
  title: "Faculty",
  description:
    "Faculty and staff of the Department of Computer Science and Engineering, Sahrdaya College of Engineering & Technology, Kodakara.",
  path: "/faculty",
});

export default async function FacultyPage() {
  const faculty = await getFaculty();

  return (
    <>
      <PageHeader
        eyebrow="Department"
        title="Faculty & staff"
        description="The Department of Computer Science and Engineering at Sahrdaya College of Engineering & Technology."
      />
      <FacultyCard faculty={faculty} />
    </>
  );
}
