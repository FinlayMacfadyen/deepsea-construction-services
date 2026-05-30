import { useMemo, useState } from "react";
import { MapPin, Ship } from "lucide-react";
import { cn } from "@/lib/utils";
import { Container, SectionHeading } from "@/components/site/primitives";
import { projects } from "@/data/content";

const filters = [
  "All",
  "Renewables",
  "Oil & Gas",
  "Subsea Cable",
  "Pipeline",
  "Decommissioning",
  "Survey",
] as const;

type Filter = (typeof filters)[number];

export function TrackRecord() {
  const [active, setActive] = useState<Filter>("All");

  const filtered = useMemo(() => {
    if (active === "All") return projects;
    return projects.filter((p) => p.sector.toLowerCase().includes(active.toLowerCase()));
  }, [active]);

  return (
    <section id="track-record" className="section-pad scroll-mt-20 border-t border-white/10 bg-navy">
      <Container>
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            index="03"
            eyebrow="Track record"
            title="Selected offshore campaigns."
            intro="A reverse-chronological record of representation and construction-management mandates. Filter by sector."
          />
          <div className="label-mono shrink-0 text-steel">
            {String(filtered.length).padStart(2, "0")} / {String(projects.length).padStart(2, "0")} records
          </div>
        </div>

        {/* Filter bar */}
        <div className="mt-10 flex flex-wrap gap-2 border-y border-white/10 py-4">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActive(f)}
              className={cn(
                "px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-label transition-colors",
                active === f
                  ? "bg-amber text-navy"
                  : "text-steel-light hover:bg-white/5 hover:text-offwhite"
              )}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Datasheet grid */}
        <div className="mt-10 grid grid-cols-1 gap-px bg-white/10 md:grid-cols-2">
          {filtered.map((p) => (
            <article key={`${p.client}-${p.period}`} className="flex flex-col bg-navy p-7 md:p-8">
              <div className="flex items-start justify-between gap-4">
                <span className="label-mono text-amber">{p.sector}</span>
                <span className="label-mono whitespace-nowrap text-steel">{p.duration}</span>
              </div>

              <h3 className="mt-5 font-display text-xl font-semibold leading-snug text-offwhite">
                {p.client}
              </h3>
              <p className="mt-1.5 text-sm font-medium text-steel-light">{p.role}</p>

              <dl className="mt-6 grid grid-cols-1 gap-y-2 border-t border-white/10 pt-5 text-sm">
                <Row k="Period" v={p.period} />
                <Row k="Location" v={p.location} icon={<MapPin size={13} />} />
                {p.vessel && <Row k="Vessel" v={p.vessel} icon={<Ship size={13} />} />}
              </dl>

              <p className="mt-5 text-sm leading-relaxed text-offwhite/75">{p.scope}</p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}

function Row({ k, v, icon }: { k: string; v: string; icon?: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[88px_1fr] items-baseline gap-3">
      <dt className="label-mono pt-0.5 text-steel">{k}</dt>
      <dd className="flex items-center gap-1.5 text-offwhite/90">
        {icon && <span className="text-steel">{icon}</span>}
        {v}
      </dd>
    </div>
  );
}
