import { cn } from "@/lib/utils";

export function Container({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return <div className={cn("mx-auto w-full max-w-[1180px] px-6 md:px-8", className)}>{children}</div>;
}

export function Eyebrow({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span className={cn("label-mono inline-flex items-center gap-2 text-amber", className)}>
      <span className="h-px w-6 bg-amber/60" aria-hidden />
      {children}
    </span>
  );
}

export function SectionHeading({
  index,
  eyebrow,
  title,
  intro,
  className,
}: {
  index?: string;
  eyebrow: string;
  title: string;
  intro?: string;
  className?: string;
}) {
  return (
    <div className={cn("max-w-2xl", className)}>
      <div className="flex items-center gap-4">
        {index && <span className="label-mono text-steel">{index}</span>}
        <Eyebrow>{eyebrow}</Eyebrow>
      </div>
      <h2 className="mt-5 font-display text-3xl font-semibold leading-tight tracking-tight text-offwhite md:text-[2.6rem]">
        {title}
      </h2>
      {intro && <p className="mt-4 text-base leading-relaxed text-steel-light">{intro}</p>}
    </div>
  );
}
