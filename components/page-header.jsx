import { Reveal } from "@/components/motion/reveal";

export function PageHeader({ eyebrow, title, description }) {
  return (
    <Reveal className="mx-auto max-w-3xl py-12 text-center sm:py-16">
      {eyebrow && (
        <p className="mb-3 text-sm font-medium tracking-widest text-primary uppercase">{eyebrow}</p>
      )}
      <h1 className="text-4xl font-bold sm:text-5xl">{title}</h1>
      {description && <p className="mt-4 text-lg text-muted-foreground">{description}</p>}
    </Reveal>
  );
}

export function SectionHeading({ eyebrow, title, description, className = "" }) {
  return (
    <Reveal className={`mb-8 ${className}`}>
      {eyebrow && (
        <p className="mb-2 text-sm font-medium tracking-widest text-primary uppercase">{eyebrow}</p>
      )}
      <h2 className="text-3xl font-bold">{title}</h2>
      {description && <p className="mt-2 max-w-2xl text-muted-foreground">{description}</p>}
    </Reveal>
  );
}
