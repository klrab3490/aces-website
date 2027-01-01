import { studyMetadata } from "@/lib/seo";
import React from "react";

export const metadata = studyMetadata({ semester: 1, kind: "PreYearQuestion", stub: true });
const page = () => {
  return <div>Semester 1 : Previous Year Question Papers</div>;
};

export default page;
