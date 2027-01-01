import { studyMetadata } from "@/lib/seo";
import React from "react";

export const metadata = studyMetadata({
  semester: 4,
  kind: "PreYearQuestion",
  code: "CST204",
  name: "Database Management Systems",
  stub: true,
});
const page = () => {
  return <div>Semester 5 : Previous Year Question Papers : </div>;
};

export default page;
