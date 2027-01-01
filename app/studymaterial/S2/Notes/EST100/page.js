import { studyMetadata } from "@/lib/seo";
import React from "react";

export const metadata = studyMetadata({
  semester: 2,
  kind: "Notes",
  code: "EST100",
  name: "Engineering Mechanics",
  stub: true,
});
const page = () => {
  return <div>Semester 1 : Notes : Engineering Graphics</div>;
};

export default page;
