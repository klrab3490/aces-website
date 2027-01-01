import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import s1w from "./ico/s1w.png";
import s2w from "./ico/s2w.png";
import s3w from "./ico/s3w.png";
import s4w from "./ico/s4w.png";
import s5w from "./ico/s5w.png";
import s6w from "./ico/s6w.png";
import s7w from "./ico/s7w.png";
import s8w from "./ico/s8w.png";
import s1b from "./ico/s1b.png";
import s2b from "./ico/s2b.png";
import s3b from "./ico/s3b.png";
import s4b from "./ico/s4b.png";
import s5b from "./ico/s5b.png";
import s6b from "./ico/s6b.png";
import s7b from "./ico/s7b.png";
import s8b from "./ico/s8b.png";

// Light-theme (w) and dark-theme (b) badge per semester.
const icons = {
  1: [s1w, s1b],
  2: [s2w, s2b],
  3: [s3w, s3b],
  4: [s4w, s4b],
  5: [s5w, s5b],
  6: [s6w, s6b],
  7: [s7w, s7b],
  8: [s8w, s8b],
};

export default function Widget({ semester }) {
  const [light, dark] = icons[semester];

  return (
    <Link
      href={`/studymaterial/S${semester}`}
      className="group flex h-full flex-col items-center rounded-2xl border bg-card p-6 text-center transition-all hover:-translate-y-1 hover:border-primary/50 hover:shadow-lg"
    >
      <Image
        src={light}
        alt=""
        width={112}
        height={112}
        className="transition-transform duration-300 group-hover:scale-105 dark:hidden"
      />
      <Image
        src={dark}
        alt=""
        width={112}
        height={112}
        className="hidden transition-transform duration-300 group-hover:scale-105 dark:block"
      />
      <h2 className="mt-4 text-lg font-semibold">Semester {semester}</h2>
      <span className="mt-1 inline-flex items-center gap-1 text-sm text-muted-foreground transition-colors group-hover:text-primary">
        Notes, question papers &amp; labs
        <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
      </span>
    </Link>
  );
}
