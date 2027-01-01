import { studyMetadata } from "@/lib/seo";
import React from "react";

export const metadata = studyMetadata({
  semester: 1,
  kind: "PreYearQuestion",
  code: "EST120",
  name: "Basics Of Civil And Mechanical Engineering",
  stub: true,
});
const page = () => {
  return <div>Semester 1 : Previous Year Question Papers : Basics Of Civil And Mechanical Engineering</div>;
};

export default page;
