import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { GLSLHills } from "@/components/ui/glsl-hills";
import { Container, Eyebrow } from "@/components/site/primitives";
import { company, heroStats } from "@/data/content";

export function Hero() {
  return (
    <section className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-navy pt-16">
      {/* Animated subsea field */}
      <div className="pointer-events-none absolute inset-0 z-0 opacity-70">
        <GLSLHills width="100%" height="100%" className="h-full w-full" />
      </div>
      {/* Depth gradients to keep text legible without using brand gradients in content */}
      <div className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(110%_80%_at_50%_120%,rgba(10,26,47,0)_0%,#0A1A2F_70%)]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 z-[1] h-40 bg-gradient-to-b from-navy to-transparent" />

      <Container className="relative z-10">
        <div className="max-w-3xl animate-fade-up">
          <Eyebrow>Independent offshore consultancy</Eyebrow>

          <h1 className="mt-6 font-display text-[2.7rem] font-semibold leading-[1.05] tracking-tight text-offwhite sm:text-6xl lg:text-[4.25rem]">
            Your interests,
            <br />
            represented offshore.
          </h1>

          <p className="mt-7 max-w-xl text-lg leading-relaxed text-steel-light">
            {company.summary}
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
            <Link
              to="/#contact"
              className="group inline-flex items-center justify-center gap-2 bg-amber px-7 py-3.5 text-[13px] font-semibold uppercase tracking-label text-navy transition-colors hover:bg-amber-dark"
            >
              Discuss your campaign
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              to="/#track-record"
              className="inline-flex items-center justify-center gap-2 border border-white/20 px-7 py-3.5 text-[13px] font-semibold uppercase tracking-label text-offwhite transition-colors hover:border-white/50"
            >
              View track record
            </Link>
          </div>

          {/* Stat bar */}
          <dl className="mt-16 grid max-w-2xl grid-cols-3 border-t border-white/10 pt-8">
            {heroStats.map((stat) => (
              <div key={stat.label} className="border-l border-white/10 px-5 first:border-l-0 first:pl-0">
                <dt className="font-display text-3xl font-semibold text-offwhite md:text-4xl">
                  {stat.value}
                </dt>
                <dd className="label-mono mt-2 text-steel-light">{stat.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Container>
    </section>
  );
}
