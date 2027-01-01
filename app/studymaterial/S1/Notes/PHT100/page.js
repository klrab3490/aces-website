import { studyMetadata } from "@/lib/seo";
import React from "react";

export const metadata = studyMetadata({
  semester: 1,
  kind: "Notes",
  code: "PHT100",
  name: "Engineering Physics A",
  stub: true,
});
const page = () => {
  return <div>Semester 1 : Notes : Engineering Physics A</div>;
};

export default page;
