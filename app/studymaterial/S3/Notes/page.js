import { studyMetadata } from "@/lib/seo";
import React from "react";

export const metadata = studyMetadata({ semester: 3, kind: "Notes", stub: true });
const page = () => {
  return <div>Semester 2 : Notes</div>;
};

export default page;
