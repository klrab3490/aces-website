import { studyMetadata } from "@/lib/seo";
import React from "react";

export const metadata = studyMetadata({ semester: 3, kind: "PreYearQuestion", stub: true });
const page = () => {
  return <div>Semester 2 : Previous Year Question Papers : Vector </div>;
};

export default page;
