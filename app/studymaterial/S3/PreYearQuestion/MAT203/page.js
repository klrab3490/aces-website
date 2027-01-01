import { studyMetadata } from "@/lib/seo";
import React from "react";

export const metadata = studyMetadata({
  semester: 3,
  kind: "PreYearQuestion",
  code: "MAT203",
  name: "Discrete Mathematical Structures",
  stub: true,
});
const page = () => {
  return <div>Semester 3 : Previous Year Question Papers : </div>;
};

export default page;
