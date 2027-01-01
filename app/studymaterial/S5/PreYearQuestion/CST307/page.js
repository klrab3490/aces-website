import { studyMetadata } from "@/lib/seo";
import React from "react";

export const metadata = studyMetadata({
  semester: 5,
  kind: "PreYearQuestion",
  code: "CST307",
  name: "Microprocessors And Microcontrollers",
  stub: true,
});
const page = () => {
  return <div>Semester 5 : Previous Year Question Papers : </div>;
};

export default page;
