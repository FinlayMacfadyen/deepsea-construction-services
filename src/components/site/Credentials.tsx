import { ShieldCheck } from "lucide-react";
import { Container, SectionHeading } from "@/components/site/primitives";
import { credentials, capabilitiesNote } from "@/data/content";

export function Credentials() {
  return (
    <section id="about" className="section-pad scroll-mt-20 border-t border-white/10 bg-navy-900">
      <Container>
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-[1fr_0.85fr] lg:gap-20">
          <div>
            <SectionHeading index="04" eyebrow="About" title="A quarter-century on deck." />
            <p className="mt-6 text-lg leading-relaxed text-steel-light">
              {credentials.experienceSummary}
            </p>
            <p className="mt-5 text-base leading-relaxed text-offwhite/80">
              {credentials.founderBio}
            </p>
          </div>

          <div className="flex flex-col gap-5">
            <div className="border border-white/10 bg-navy p-7">
              <div className="flex items-center gap-3">
                <ShieldCheck size={18} className="text-amber" />
                <span className="label-mono text-offwhite">Offshore certifications</span>
              </div>
              <ul className="mt-5 divide-y divide-white/10">
                {credentials.certifications.map((c) => (
                  <li key={c} className="flex items-center justify-between py-3 text-sm">
                    <span className="text-offwhite/90">{c}</span>
                    <span className="label-mono text-steel">Current</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-xs leading-relaxed text-steel">
                Certification expiry dates and additional tickets confirmed on request.
              </p>
            </div>

            <div className="border border-white/10 bg-navy p-7">
              <span className="label-mono text-offwhite">Core capabilities</span>
              <div className="mt-4 flex flex-wrap gap-2">
                {capabilitiesNote.map((c) => (
                  <span
                    key={c}
                    className="border border-white/10 px-2.5 py-1 font-mono text-[11px] text-steel-light"
                  >
                    {c}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
