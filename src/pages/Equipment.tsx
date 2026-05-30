import {
  Camera,
  Lightbulb,
  Crosshair,
  MonitorPlay,
  Radio,
  ArrowUpRight,
  ExternalLink,
} from "lucide-react";
import { Container, Eyebrow } from "@/components/site/primitives";
import { ctecnics, company } from "@/data/content";

const categoryIcons = [Camera, Lightbulb, Crosshair, MonitorPlay, Radio];

export function Equipment() {
  return (
    <div className="bg-navy-900">
      {/* Distinct partner header band */}
      <section className="relative border-b border-white/10 bg-navy pt-28 md:pt-36">
        {/* technical grid backdrop to differentiate from consultancy pages */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(to right, #6B7A8A 1px, transparent 1px), linear-gradient(to bottom, #6B7A8A 1px, transparent 1px)",
            backgroundSize: "44px 44px",
          }}
        />
        <Container className="relative pb-20">
          <Eyebrow>Equipment · Distribution</Eyebrow>
          <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_0.8fr] lg:items-end">
            <div>
              <h1 className="font-display text-4xl font-semibold leading-[1.06] tracking-tight text-offwhite md:text-[3.25rem]">
                {ctecnics.sectionTitle}
              </h1>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-steel-light">
                {ctecnics.partner.about}
              </p>
            </div>
            <div className="border border-white/10 bg-navy-800 p-6">
              <div className="label-mono text-steel">Partner</div>
              <div className="mt-2 font-display text-xl font-semibold text-offwhite">
                {ctecnics.partner.name}
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-4">
                <span className="label-mono text-amber">{ctecnics.partner.relationship}</span>
                <a
                  href={ctecnics.partner.website}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs text-steel-light hover:text-offwhite"
                >
                  c-tecnics.com <ExternalLink size={12} />
                </a>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Application sectors */}
      <section className="border-b border-white/10 bg-navy-900 py-12">
        <Container>
          <div className="flex flex-col gap-5 md:flex-row md:items-center md:gap-10">
            <span className="label-mono shrink-0 text-steel">Application sectors</span>
            <div className="flex flex-wrap gap-2.5">
              {ctecnics.applications.map((app) => (
                <span
                  key={app}
                  className="border border-white/12 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-label text-offwhite/85"
                >
                  {app}
                </span>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Product categories */}
      <section className="section-pad bg-navy-900">
        <Container>
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-semibold tracking-tight text-offwhite md:text-3xl">
              Product categories
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-steel-light">
              Five lines of C-Tecnics subsea electronics, available through {company.name}. Example
              models shown — full datasheets and configuration on enquiry.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-px bg-white/10 md:grid-cols-2 lg:grid-cols-3">
            {ctecnics.categories.map((cat, i) => {
              const Icon = categoryIcons[i % categoryIcons.length];
              return (
                <article key={cat.category} className="flex flex-col bg-navy-900 p-7 md:p-8">
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center border border-amber/40 text-amber">
                      <Icon size={20} />
                    </div>
                    <span className="label-mono text-steel">{String(i + 1).padStart(2, "0")}</span>
                  </div>
                  <h3 className="mt-6 font-display text-lg font-semibold leading-snug text-offwhite">
                    {cat.category}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-steel-light">{cat.description}</p>
                  <div className="mt-6 border-t border-white/10 pt-5">
                    <div className="label-mono mb-3 text-steel">Example models</div>
                    <ul className="space-y-2">
                      {cat.models.map((m) => (
                        <li key={m} className="flex items-start gap-2.5 font-mono text-[12.5px] text-offwhite/85">
                          <span className="mt-1.5 h-1 w-1 shrink-0 bg-amber" aria-hidden />
                          {m}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              );
            })}

            {/* CTA cell to balance the grid */}
            <article className="flex flex-col justify-between bg-navy p-7 md:p-8">
              <div>
                <span className="label-mono text-amber">Enquiries</span>
                <h3 className="mt-6 font-display text-lg font-semibold leading-snug text-offwhite">
                  Specify the right system for your operation.
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-steel-light">
                  Cameras, lighting, lasers, video and comms — configured for your vessel, ROV or
                  diving spread.
                </p>
              </div>
              <a
                href={`mailto:${company.contact.email}?subject=C-Tecnics%20equipment%20enquiry`}
                className="group mt-8 inline-flex items-center gap-2 self-start bg-amber px-6 py-3 text-[12px] font-semibold uppercase tracking-label text-navy transition-colors hover:bg-amber-dark"
              >
                Enquire about C-Tecnics equipment
                <ArrowUpRight size={15} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </article>
          </div>

          <p className="mt-10 max-w-3xl text-xs leading-relaxed text-steel">
            Product details are drawn from C-Tecnics' public materials and should be confirmed
            against current datasheets. Authorised-reseller wording and the permitted product list
            to be verified with C-Tecnics Ltd before publishing.
          </p>
        </Container>
      </section>
    </div>
  );
}
