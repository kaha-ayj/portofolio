import { experiences } from "../data/portfolio";
import Reveal from "./ui/Reveal";
import SectionTitle from "./ui/SectionTitle";

export default function Experience() {
  return (
    <section id="pengalaman" className="relative bg-deep-navy text-warm-white">
      <div className="section">
        <Reveal>
          <SectionTitle tone="dark" eyebrow="PERJALANAN PROFESIONAL" title="Pengalaman kerja." index="03" />
        </Reveal>

        <div className="mt-12 border-t-2 border-warm-white/20">
          {experiences.map((experience, index) => (
            <Reveal key={experience.role} delay={index * 90}>
              <div className="group grid gap-4 border-b-2 border-warm-white/20 py-8 transition-colors duration-300 hover:bg-stone-blue sm:grid-cols-[180px_1fr] sm:px-5 lg:grid-cols-[220px_1fr_1fr] lg:items-start">
                <span className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[.12em] text-stone-blue transition-colors duration-300 group-hover:text-deep-navy">
                  <span className="h-2 w-2 shrink-0 bg-stone-blue transition-colors duration-300 group-hover:bg-deep-navy" />
                  {experience.year}
                </span>
                <div>
                  <h3 className="font-display text-xl font-bold leading-snug tracking-[-0.015em] text-warm-white transition-colors duration-300 group-hover:text-deep-navy">
                    {experience.role}
                  </h3>
                  <p className="mt-1.5 text-sm font-medium text-warm-white/65 transition-colors duration-300 group-hover:text-deep-navy/75">
                    {experience.company}
                  </p>
                </div>
                <p className="max-w-md text-sm leading-7 text-warm-white/70 transition-colors duration-300 group-hover:text-deep-navy/85">
                  {experience.text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
