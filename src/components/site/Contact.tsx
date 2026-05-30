import { Mail, Phone, Linkedin, ArrowRight } from "lucide-react";
import { Container, Eyebrow } from "@/components/site/primitives";
import { company } from "@/data/content";

export function Contact() {
  const items = [
    { icon: Mail, label: "Email", value: company.contact.email, href: `mailto:${company.contact.email}` },
    { icon: Phone, label: "Phone", value: company.contact.phone, href: `tel:${company.contact.phone.replace(/\s|\(|\)/g, "")}` },
    { icon: Linkedin, label: "LinkedIn", value: "View profile", href: company.contact.linkedin },
  ];

  return (
    <section id="contact" className="section-pad scroll-mt-20 border-t border-white/10 bg-navy">
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_0.9fr] lg:gap-20">
          <div>
            <Eyebrow>Contact</Eyebrow>
            <h2 className="mt-6 font-display text-3xl font-semibold leading-tight tracking-tight text-offwhite md:text-[2.6rem]">
              Discuss your campaign.
            </h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-steel-light">
              For client representation, construction management or field-engineering mandates,
              reach out directly. {company.name} is based in {company.basedIn}, mobilising worldwide.
            </p>
            <a
              href={`mailto:${company.contact.email}`}
              className="group mt-9 inline-flex items-center gap-2 bg-amber px-7 py-3.5 text-[13px] font-semibold uppercase tracking-label text-navy transition-colors hover:bg-amber-dark"
            >
              Discuss your campaign
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </a>
          </div>

          <div className="flex flex-col border-t border-white/10">
            {items.map(({ icon: Icon, label, value, href }) => (
              <a
                key={label}
                href={href}
                target={label === "LinkedIn" ? "_blank" : undefined}
                rel="noreferrer"
                className="group flex items-center justify-between border-b border-white/10 py-6 transition-colors hover:bg-navy-800"
              >
                <div className="flex items-center gap-4">
                  <Icon size={18} className="text-amber" />
                  <div>
                    <div className="label-mono text-steel">{label}</div>
                    <div className="mt-1 text-base text-offwhite">{value}</div>
                  </div>
                </div>
                <ArrowRight size={16} className="text-steel transition-transform group-hover:translate-x-1 group-hover:text-offwhite" />
              </a>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
