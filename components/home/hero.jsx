"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";

const ease = [0.22, 1, 0.36, 1];

export function Hero() {
  const reduce = useReducedMotion();
  const rise = (delay) => ({
    initial: reduce ? false : { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay, ease },
  });

  return (
    <section className="relative isolate -mx-4 overflow-hidden px-4 pt-20 pb-24 sm:-mx-6 sm:px-6 sm:pt-28 lg:-mx-8 lg:px-8">
      <div className="absolute inset-0 -z-10 bg-grid [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_70%)]" />
      <motion.div
        aria-hidden
        className="absolute top-[-10rem] left-1/2 -z-10 size-[36rem] -translate-x-1/2 rounded-full bg-primary/25 blur-3xl"
        animate={reduce ? undefined : { scale: [1, 1.08, 1], opacity: [0.6, 0.9, 0.6] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="mx-auto max-w-3xl text-center">
        <motion.p
          {...rise(0)}
          className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border bg-background/60 px-3 py-1 text-xs font-medium text-muted-foreground backdrop-blur"
        >
          <span className="size-1.5 rounded-full bg-primary" />
          Department of Computer Science &amp; Engineering
        </motion.p>
        <motion.h1 {...rise(0.1)} className="text-5xl leading-[1.05] font-bold sm:text-7xl">
          Association of{" "}
          <span className="bg-gradient-to-r from-primary to-[oklch(0.6_0.2_300)] bg-clip-text text-transparent">
            Computer Science
          </span>{" "}
          Engineering Students
        </motion.h1>
        <motion.p {...rise(0.2)} className="mx-auto mt-6 max-w-xl text-lg text-muted-foreground">
          Sahrdaya College of Engineering &amp; Technology, Kodakara
        </motion.p>
        <motion.div {...rise(0.3)} className="mt-10 flex flex-wrap justify-center gap-3">
          <Button
            size="lg"
            className="h-11 px-5 text-sm"
            render={<Link href="/event" />}
            nativeButton={false}
          >
            Explore events <ArrowRight data-icon="inline-end" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="h-11 px-5 text-sm"
            render={<Link href="/studymaterial" />}
            nativeButton={false}
          >
            <BookOpen data-icon="inline-start" /> Study materials
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
