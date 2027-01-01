import { studyMetadata } from "@/lib/seo";
import React from "react";
import Link from "next/link";

export const metadata = studyMetadata({ semester: 1 });

const page = () => {
  return (
    <section className="w-full flex-col">
      <h1 className="head_text flex justify-center text-4xl font-bold text-foreground">
        <div className="underline">Semester 1</div>
      </h1>
      <h2 className="head_text mt-5 text-2xl font-bold text-foreground">Study Materials :</h2>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        <ul className="ml-5 w-full list-disc">
          <li>
            {" "}
            <Link href={"/studymaterial/S1/Notes/MAT101"}>Linear Algebra And Calculus (MAT101)</Link>{" "}
          </li>
          <li>
            {" "}
            <Link href={"/studymaterial/S1/Notes/PHT100"}>Engineering Physics A (PHT100)</Link>{" "}
          </li>
          <li>
            {" "}
            <Link href={"/studymaterial/S1/Notes/EST110"}>Engineering Graphics (EST110)</Link>{" "}
          </li>
          <li>
            {" "}
            <Link href={"/studymaterial/S1/Notes/EST120"}>
              Basics Of Civil And Mechanical Engineering (EST120)
            </Link>{" "}
          </li>
          <li>
            {" "}
            <Link href={"/studymaterial/S1/Notes/HUN101"}>Life Skills (HUN101)</Link>{" "}
          </li>
        </ul>
      </div>
      <h2 className="head_text mt-5 text-2xl font-bold text-foreground">Previous Year Question Papers :</h2>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        <ul className="ml-5 w-full list-disc">
          <li>
            {" "}
            <Link href={"/studymaterial/S1/PreYearQuestion/MAT101"}>
              Linear Algebra And Calculus (MAT101)
            </Link>{" "}
          </li>
          <li>
            {" "}
            <Link href={"/studymaterial/S1/PreYearQuestion/PHT100"}>Engineering Physics A (PHT100)</Link>{" "}
          </li>
          <li>
            {" "}
            <Link href={"/studymaterial/S1/PreYearQuestion/EST110"}>Engineering Graphics (EST110)</Link>{" "}
          </li>
          <li>
            {" "}
            <Link href={"/studymaterial/S1/PreYearQuestion/EST120"}>
              Basics Of Civil And Mechanical Engineering (EST120)
            </Link>{" "}
          </li>
          <li>
            {" "}
            <Link href={"/studymaterial/S1/PreYearQuestion/HUN101"}>Life Skills (HUN101)</Link>{" "}
          </li>
        </ul>
      </div>
    </section>
  );
};

export default page;
