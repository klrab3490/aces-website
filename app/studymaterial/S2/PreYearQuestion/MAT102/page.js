import { studyMetadata } from "@/lib/seo";
import React from "react";

export const metadata = studyMetadata({
  semester: 2,
  kind: "PreYearQuestion",
  code: "MAT102",
  name: "Vector Calculus, Differential Equations And Transforms",
  stub: true,
});
const page = () => {
  return <div>Semester 2 : Previous Year Question Papers : Engineering Graphics</div>;
};

export default page;
