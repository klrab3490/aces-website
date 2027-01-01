import { studyMetadata } from "@/lib/seo";
import React from "react";

export const metadata = studyMetadata({
  semester: 6,
  kind: "Notes",
  code: "CST322",
  name: "Data Analytics",
  stub: true,
});
const page = () => {
  return <div>Semester 5 : Notes : </div>;
};

export default page;
