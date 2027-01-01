import { studyMetadata } from "@/lib/seo";
import React from "react";
import Link from "next/link";

export const metadata = studyMetadata({ semester: 8 });

const page = () => {
  return (
    <section className="w-full flex-col">
      <h1 className="head_text flex justify-center text-4xl font-bold text-foreground">
        <div className="underline">Semester 8</div>
      </h1>
      <h2 className="head_text mt-5 text-2xl font-bold text-foreground">Study Materials :</h2>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        <ul className="ml-5 w-full list-disc">
          <li>
            {" "}
            <Link href={"/studymaterial/S8/Notes/"}></Link>{" "}
          </li>
        </ul>
      </div>
      <h2 className="head_text mt-5 text-2xl font-bold text-foreground">Previous Year Question Papers :</h2>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        <ul className="ml-5 w-full list-disc">
          <li>
            {" "}
            <Link href={"/studymaterial/S8/PreYearQuestion/"}></Link>{" "}
          </li>
        </ul>
      </div>
    </section>
  );
};

export default page;
