"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "motion/react";
import { stats } from "@/data/stats";

function Counter({ value, suffix }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduce = useReducedMotion();
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      setDisplay(value);
      return;
    }
    const controls = animate(0, value, {
      duration: 1.4,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setDisplay(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, reduce, value]);

  return (
    <span ref={ref} className="tabular-nums">
      {display}
      {suffix}
    </span>
  );
}

export function Stats() {
  return (
    <dl className="grid grid-cols-2 divide-x divide-y overflow-hidden rounded-2xl border bg-card sm:grid-cols-4 sm:divide-y-0">
      {stats.map(({ value, suffix, label }) => (
        <div key={label} className="p-6 text-center">
          <dt className="sr-only">{label}</dt>
          <dd className="font-heading text-4xl font-bold text-primary">
            <Counter value={value} suffix={suffix} />
          </dd>
          <dd className="mt-1 text-sm text-muted-foreground">{label}</dd>
        </div>
      ))}
    </dl>
  );
}
