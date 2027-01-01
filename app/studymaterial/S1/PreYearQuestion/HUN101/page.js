import { studyMetadata } from "@/lib/seo";
import React from "react";

export const metadata = studyMetadata({
  semester: 1,
  kind: "PreYearQuestion",
  code: "HUN101",
  name: "Life Skills",
  stub: true,
});
const page = () => {
  return <div>Semester 1 : Previous Year Question Papers : Life Skill</div>;
};

export default page;
