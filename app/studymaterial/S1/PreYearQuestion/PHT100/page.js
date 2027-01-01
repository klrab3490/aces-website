import { studyMetadata } from "@/lib/seo";
import React from "react";

export const metadata = studyMetadata({
  semester: 1,
  kind: "PreYearQuestion",
  code: "PHT100",
  name: "Engineering Physics A",
  stub: true,
});
const page = () => {
  return <div>Semester 1 : Previous Year Question Papers : Engineering Physics A</div>;
};

export default page;
