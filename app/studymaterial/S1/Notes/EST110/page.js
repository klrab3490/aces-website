import { studyMetadata } from "@/lib/seo";
import React from "react";

export const metadata = studyMetadata({
  semester: 1,
  kind: "Notes",
  code: "EST110",
  name: "Engineering Graphics",
  stub: true,
});

const page = () => {
  return (
    <section className="w-full flex-col">
      <h1 className="head_text flex justify-center text-4xl font-bold text-foreground">
        <div className="underline">Semester 1 : Notes : Engineering Graphics</div>
      </h1>
      <h3 className="head_text mt-5 text-2xl font-bold text-foreground">Module 1 :-</h3>
      <h3 className="head_text mt-5 text-2xl font-bold text-foreground">Module 2 :-</h3>
      <h3 className="head_text mt-5 text-2xl font-bold text-foreground">Module 3 :-</h3>
      <h3 className="head_text mt-5 text-2xl font-bold text-foreground">Module 4 :-</h3>
      <h3 className="head_text mt-5 text-2xl font-bold text-foreground">Module 5 :-</h3>
    </section>
  );
};

export default page;
