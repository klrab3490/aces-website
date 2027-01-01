import { studyMetadata } from "@/lib/seo";
import React from "react";

export const metadata = studyMetadata({
  semester: 1,
  kind: "Notes",
  code: "MAT101",
  name: "Linear Algebra And Calculus",
  stub: true,
});
const page = () => {
  return <div>Semester 1 : Notes : Linear Algebra And Calculus</div>;
};

export default page;
