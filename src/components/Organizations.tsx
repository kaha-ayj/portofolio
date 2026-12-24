import { organizations } from "../data/portfolio";
import Reveal from "./ui/Reveal";
import SectionTitle from "./ui/SectionTitle";

export default function Organizations() {
  return (
    <section id="organisasi" className="relative bg-warm-white text-deep-navy">
      <div className="section">
        <Reveal>
          <SectionTitle tone="light" eyebrow="DI LUAR KELAS" title="Organisasi" index="04" />
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {organizations.map((organization, index) => {
            const blueTone = index % 2 === 1;
            return (
              <Reveal key={organization.title} delay={index * 100} className="h-full">
                <article
                  className={`group flex h-full flex-col gap-5 p-4 transition duration-300 hover:-translate-y-1 sm:flex-row sm:items-center sm:gap-6 sm:p-5 ${
                    blueTone
                      ? "bg-stone-blue text-deep-navy"
                      : "bg-deep-navy text-warm-white"
                  }`}
                >
                  <div
                    className={`h-52 w-full shrink-0 overflow-hidden p-2 sm:h-52 sm:w-48 ${
                      blueTone ? "bg-deep-navy" : "bg-stone-blue"
                    }`}
                  >
                    <img
                      src={organization.image}
                      alt={organization.title}
                      loading="lazy"
                      className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="mb-5 flex items-center justify-between gap-3">
                      <span
                        className={`flex h-11 w-11 shrink-0 items-center justify-center text-2xl transition duration-300 group-hover:rotate-6 ${
                          blueTone
                            ? "bg-deep-navy text-stone-blue"
                            : "bg-stone-blue text-deep-navy"
                        }`}
                      >
                        {organization.icon}
                      </span>

                      <span
                        className={`text-[11px] font-bold uppercase tracking-[.12em] ${
                          blueTone ? "text-deep-navy/65" : "text-stone-blue"
                        }`}
                      >
                        {organization.period}
                      </span>
                    </div>

                    <h3 className="font-display text-xl font-bold leading-snug tracking-[-0.015em]">
                      {organization.title}
                    </h3>

                    <p
                      className={`mt-3 text-sm font-medium ${
                        blueTone ? "text-deep-navy/80" : "text-warm-white/70"
                      }`}
                    >
                      {organization.role}
                    </p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
