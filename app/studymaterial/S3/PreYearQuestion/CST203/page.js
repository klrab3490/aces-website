import { studyMetadata } from "@/lib/seo";
import React from "react";

export const metadata = studyMetadata({
  semester: 3,
  kind: "PreYearQuestion",
  code: "CST203",
  name: "Logic System Design",
  stub: true,
});
const page = () => {
  return <div>Semester 3 : Previous Year Question Papers : </div>;
};

export default page;
