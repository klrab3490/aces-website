import { studyMetadata } from "@/lib/seo";
import React from "react";
import Link from "next/link";

export const metadata = studyMetadata({ semester: 2 });

const page = () => {
  return (
    <section className="w-full flex-col">
      <h1 className="head_text flex justify-center text-4xl font-bold text-foreground">
        <div className="underline">Semester 2</div>
      </h1>
      <h2 className="head_text mt-5 text-2xl font-bold text-foreground">Study Materials :</h2>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        <ul className="ml-5 w-full list-disc">
          <li>
            {" "}
            <Link href={"/studymaterial/S2/Notes/CYT100"}>Engineering Chemistry (CYT100)</Link>{" "}
          </li>
          <li>
            {" "}
            <Link href={"/studymaterial/S2/Notes/EST100"}>Engineering Mechanics (EST100)</Link>{" "}
          </li>
          <li>
            {" "}
            <Link href={"/studymaterial/S2/Notes/EST102"}>Programming In C (EST102)</Link>{" "}
          </li>
          <li>
            {" "}
            <Link href={"/studymaterial/S2/Notes/EST130"}>
              Basics Of Electrical And Electronics Engineering (EST130)
            </Link>{" "}
          </li>
          <li>
            {" "}
            <Link href={"/studymaterial/S2/Notes/HUN102"}>Professional Communication (HUN102)</Link>{" "}
          </li>
          <li>
            {" "}
            <Link href={"/studymaterial/S2/Notes/MAT102"}>
              Vector Calculus, Differential Equations And Transforms (MAT102)
            </Link>{" "}
          </li>
        </ul>
      </div>
      <h2 className="head_text mt-5 text-2xl font-bold text-foreground">Previous Year Question Papers :</h2>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        <ul className="ml-5 w-full list-disc">
          <li>
            {" "}
            <Link href={"/studymaterial/S2/PreYearQuestion/CYT100"}>Engineering Chemistry (CYT100)</Link>{" "}
          </li>
          <li>
            {" "}
            <Link href={"/studymaterial/S2/PreYearQuestion/EST100"}>Engineering Mechanics (EST100)</Link>{" "}
          </li>
          <li>
            {" "}
            <Link href={"/studymaterial/S2/PreYearQuestion/EST102"}>Programming In C (EST102)</Link>{" "}
          </li>
          <li>
            {" "}
            <Link href={"/studymaterial/S2/PreYearQuestion/EST130"}>
              Basics Of Electrical And Electronics Engineering (EST130)
            </Link>{" "}
          </li>
          <li>
            {" "}
            <Link href={"/studymaterial/S2/PreYearQuestion/HUN102"}>
              Professional Communication (HUN102)
            </Link>{" "}
          </li>
          <li>
            {" "}
            <Link href={"/studymaterial/S2/PreYearQuestion/MAT102"}>
              Vector Calculus, Differential Equations And Transforms (MAT102)
            </Link>{" "}
          </li>
        </ul>
      </div>
    </section>
  );
};

export default page;
