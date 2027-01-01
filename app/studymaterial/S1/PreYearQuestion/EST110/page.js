import { studyMetadata } from "@/lib/seo";
import React from "react";

export const metadata = studyMetadata({
  semester: 1,
  kind: "PreYearQuestion",
  code: "EST110",
  name: "Engineering Graphics",
  stub: true,
});
const page = () => {
  return <div>Semester 1 : : Engineering Graphics</div>;
};

export default page;
