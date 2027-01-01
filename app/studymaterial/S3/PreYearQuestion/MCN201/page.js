import { studyMetadata } from "@/lib/seo";
import React from "react";

export const metadata = studyMetadata({
  semester: 3,
  kind: "PreYearQuestion",
  code: "MCN201",
  name: "Sustainable Engineering",
  stub: true,
});
const page = () => {
  return <div>Semester 3 : Previous Year Question Papers : </div>;
};

export default page;
