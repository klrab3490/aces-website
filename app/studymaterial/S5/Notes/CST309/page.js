import { studyMetadata } from "@/lib/seo";
import React from "react";

export const metadata = studyMetadata({
  semester: 5,
  kind: "Notes",
  code: "CST309",
  name: "Management Of Software Systems",
  stub: true,
});
const page = () => {
  return <div>Semester 5 : Notes : </div>;
};

export default page;
