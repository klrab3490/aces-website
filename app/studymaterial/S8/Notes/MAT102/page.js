import { studyMetadata } from "@/lib/seo";
import React from "react";

export const metadata = studyMetadata({
  semester: 8,
  kind: "Notes",
  code: "MAT102",
  name: "Vector Calculus, Differential Equations And Transforms",
  stub: true,
});
const page = () => {
  return <div>Semester 1 : Notes : Engineering Graphics</div>;
};

export default page;
