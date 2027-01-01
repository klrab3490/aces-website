import { studyMetadata } from "@/lib/seo";
import React from "react";

export const metadata = studyMetadata({
  semester: 4,
  kind: "Notes",
  code: "CST206",
  name: "Operating Systems",
  stub: true,
});
const page = () => {
  return <div>Semester 4 : Notes : </div>;
};

export default page;
