import { studyMetadata } from "@/lib/seo";
import React from "react";

export const metadata = studyMetadata({
  semester: 4,
  kind: "Notes",
  code: "CST204",
  name: "Database Management Systems",
  stub: true,
});
const page = () => {
  return <div>Semester 4 : Notes : </div>;
};

export default page;
