import { studyMetadata } from "@/lib/seo";
import React from "react";

export const metadata = studyMetadata({
  semester: 6,
  kind: "Notes",
  code: "CST304",
  name: '{" "} Computer Graphics And Image Processing (CST304){" "}',
  stub: true,
});
const page = () => {
  return <div>Semester 6 : Notes : </div>;
};

export default page;
