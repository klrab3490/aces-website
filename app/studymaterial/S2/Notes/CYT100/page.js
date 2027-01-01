import { studyMetadata } from "@/lib/seo";
import React from "react";

export const metadata = studyMetadata({
  semester: 2,
  kind: "Notes",
  code: "CYT100",
  name: "Engineering Chemistry",
  stub: true,
});
const page = () => {
  return <div>Semester 2 : Notes : Engineering Chemistry</div>;
};

export default page;
