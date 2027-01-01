import { studyMetadata } from "@/lib/seo";
import React from "react";

export const metadata = studyMetadata({ semester: 1, kind: "Notes", stub: true });
const page = () => {
  return <div>Semester 1 : Notes</div>;
};

export default page;
