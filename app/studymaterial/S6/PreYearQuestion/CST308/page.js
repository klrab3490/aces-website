import { studyMetadata } from "@/lib/seo";
import React from "react";

export const metadata = studyMetadata({
  semester: 6,
  kind: "PreYearQuestion",
  code: "CST308",
  name: "Comprehensive Course Work",
  stub: true,
});
const page = () => {
  return <div>Semester 5 : Notes : </div>;
};

export default page;
