import { ArrowUpRight } from "lucide-react";
import { Container, SectionHeading } from "@/components/site/primitives";
import { sectors } from "@/data/content";

export function Sectors() {
  return (
    <section id="sectors" className="section-pad scroll-mt-20 border-t border-white/10 bg-navy-900">
      <Container>
        <SectionHeading
          index="02"
          eyebrow="Sectors"
          title="Three theatres. One standard of delivery."
        />

        <div className="mt-14 grid grid-cols-1 gap-px overflow-hidden border border-white/10 bg-white/10 md:grid-cols-3">
          {sectors.map((sector, i) => (
            <div key={sector.name} className="flex flex-col bg-navy p-8 md:p-9">
              <div className="flex items-start justify-between">
                <span className="label-mono text-amber">{`P${i + 1}`}</span>
                <ArrowUpRight size={18} className="text-steel" />
              </div>
              <h3 className="mt-8 font-display text-2xl font-semibold leading-tight text-offwhite">
                {sector.name}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-steel-light">{sector.blurb}</p>
              <ul className="mt-7 space-y-3 border-t border-white/10 pt-6">
                {sector.points.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-sm text-offwhite/85">
                    <span className="mt-2 h-1 w-1 shrink-0 bg-amber" aria-hidden />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
