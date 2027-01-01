import { studyMetadata } from "@/lib/seo";
import React from "react";

export const metadata = studyMetadata({
  semester: 4,
  kind: "Notes",
  code: "MCN202",
  name: "Constitution Of India",
  stub: true,
});
const page = () => {
  return <div>Semester 4 : Notes : </div>;
};

export default page;
