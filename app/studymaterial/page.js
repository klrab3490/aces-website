import { pageMetadata } from "@/lib/seo";
import Widget from "@/components/studymaterial/widget";
import { PageHeader } from "@/components/page-header";
import { Stagger, StaggerItem } from "@/components/motion/reveal";

export const metadata = pageMetadata({
  title: "Study Materials",
  description:
    "Free KTU notes and previous year question papers for every B.Tech Computer Science and Engineering semester, shared by ACES, Sahrdaya College.",
  path: "/studymaterial",
});

export default function StudyMaterialPage() {
  return (
    <>
      <PageHeader
        eyebrow="Resources"
        title="Study materials"
        description="Module-wise notes, previous year question papers and lab programs for every semester."
      />
      <Stagger className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
        {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
          <StaggerItem key={n}>
            <Widget semester={n} />
          </StaggerItem>
        ))}
      </Stagger>
    </>
  );
}
