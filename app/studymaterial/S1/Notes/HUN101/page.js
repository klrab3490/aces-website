import { studyMetadata } from "@/lib/seo";
import React from "react";

export const metadata = studyMetadata({
  semester: 1,
  kind: "Notes",
  code: "HUN101",
  name: "Life Skills",
  stub: true,
});
const page = () => {
  return <div>Semester 1 : Notes : Life Skill</div>;
};

export default page;
