import { Container, SectionHeading } from "@/components/site/primitives";
import { services } from "@/data/content";

export function Services() {
  return (
    <section id="services" className="section-pad scroll-mt-20 bg-navy">
      <Container>
        <SectionHeading
          index="01"
          eyebrow="What we do"
          title="Operator-grade oversight, vessel to seabed."
          intro="Senior representation and construction management across the full offshore campaign — from mobilisation and loadout through installation, intervention and as-built sign-off."
        />

        <div className="mt-14 grid grid-cols-1 border-l border-t border-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, i) => (
            <article
              key={service.title}
              className="group relative flex flex-col border-b border-r border-white/10 p-7 transition-colors hover:bg-navy-800"
            >
              <span className="label-mono text-steel">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-5 font-display text-lg font-semibold leading-snug text-offwhite">
                {service.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-steel-light">{service.description}</p>
              <span className="mt-6 h-px w-0 bg-amber transition-all duration-300 group-hover:w-10" />
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
