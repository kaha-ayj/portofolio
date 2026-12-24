import { achievement } from "../data/portfolio";
import Reveal from "./ui/Reveal";
import SectionTitle from "./ui/SectionTitle";

export default function Achievement() {
  return (
    <section id="pencapaian" className="relative bg-deep-navy text-warm-white">
      <div className="section">
        <Reveal>
          <SectionTitle tone="dark" eyebrow="MILESTONE" title="Kompetisi & pencapaian." index="05" />
        </Reveal>

        <Reveal delay={100}>
          <div className="mt-12 overflow-hidden bg-warm-white text-deep-navy transition duration-300 hover:-translate-y-1">
            <article className="grid md:grid-cols-[1fr_1.8fr]">
              <div className="flex flex-col p-7 md:p-10">
                <div className="mb-12 flex items-center justify-between gap-4">
                  <span className="bg-deep-navy px-2.5 py-1 text-xs font-bold tracking-[.12em] text-warm-white">
                    {achievement.number}
                  </span>
                  <span className="text-xs font-bold uppercase tracking-[.12em] text-deep-navy/60">
                    {achievement.year}
                  </span>
                </div>

                <h3 className="font-display text-2xl font-bold leading-snug tracking-[-0.02em] md:text-3xl">
                  {achievement.title}
                </h3>

                <p className="mt-3 text-xs font-bold uppercase tracking-[.16em] text-deep-navy/65">
                  {achievement.subtitle}
                </p>
              </div>

              <div className="grid min-h-[260px] grid-cols-2 gap-2 bg-stone-blue p-2 md:min-h-[350px] md:gap-3 md:p-3">
                {achievement.images.map((image) => (
                  <div key={image.src} className="overflow-hidden bg-deep-navy">
                    <img
                      src={image.src}
                      alt={image.alt}
                      loading="lazy"
                      className="h-full min-h-[260px] w-full object-cover transition duration-700 ease-out hover:scale-105 md:min-h-[350px]"
                    />
                  </div>
                ))}
              </div>
            </article>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
