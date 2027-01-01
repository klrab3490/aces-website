import { studyMetadata } from "@/lib/seo";
import React from "react";

export const metadata = studyMetadata({
  semester: 2,
  kind: "PreYearQuestion",
  code: "EST130",
  name: "Basics Of Electrical And Electronics Engineering",
  stub: true,
});
const page = () => {
  return <div>Semester 2 : Previous Year Question Papers : Engineering Graphics</div>;
};

export default page;
