import profilePhoto from "../assets/profile-khusnul.jpg";
import { heroRoles } from "../data/portfolio";
import { useTypewriter } from "../hooks/useTypewriter";
import { ArrowUpRight, CodeIcon } from "./ui/Icons";
import Reveal from "./ui/Reveal";

const TECH_STRIP = ["Dart", "Golang", "PHP/Laravel", "React"];

export default function Hero() {
  const typed = useTypewriter(heroRoles);

  return (
    <section id="tentang" className="relative overflow-hidden bg-warm-white text-deep-navy">
      <div className="relative mx-auto grid min-h-[calc(100vh-5rem)] max-w-6xl items-center gap-14 px-6 pb-12 pt-32 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 lg:px-8 lg:pb-16 lg:pt-36">
        <div className="relative z-10">
          <Reveal delay={0}>
            <div className="mb-7 inline-flex items-center gap-3 bg-deep-navy px-4 py-2.5 text-[11px] font-bold uppercase tracking-[.18em] text-warm-white">
              <span className="h-2 w-2 animate-pulse rounded-full bg-stone-blue" />
              FULLSTACK DEVELOPER
            </div>
          </Reveal>

          <Reveal delay={90}>
            <p className="mb-4 text-lg font-medium text-deep-navy/70">Halo, Perkenalkan saya,</p>
          </Reveal>

          <Reveal delay={160}>
            <h1 className="font-display text-[clamp(3.5rem,8.6vw,7.75rem)] font-bold leading-[0.9] tracking-[-0.055em] text-deep-navy">
              Khusnul
              <br />
              Khotimah<span className="text-stone-blue">.</span>
            </h1>
          </Reveal>

          <Reveal delay={230}>
            <p className="mt-7 flex min-h-10 flex-wrap items-center gap-x-3 gap-y-2 text-lg font-medium sm:text-xl">
              <span className="text-deep-navy/70">Fokus di</span>
              <span className="inline-flex items-center bg-stone-blue px-2.5 py-0.5 font-semibold text-deep-navy">
                <span aria-hidden="true">{typed}</span>
                <span className="sr-only">{heroRoles.join(", ")}</span>
                <span className="type-caret" aria-hidden="true" />
              </span>
            </p>
          </Reveal>

          <Reveal delay={300}>
            <p className="mt-6 max-w-xl text-base leading-8 text-deep-navy/75 sm:text-lg">
              Saya memiliki ketertarikan dalam pengembangan aplikasi web dan
              mobile, baik dari sisi frontend maupun backend. Senang mengeksplorasi 
              teknologi baru dan mengubah ide menjadi solusi digital yang fungsional,
              menarik, serta mudah digunakan.
            </p>
          </Reveal>

          <Reveal delay={370}>
            <div className="mt-9 flex flex-wrap gap-3">
              <a
                href="#proyek"
                className="group flex items-center gap-3 rounded-full bg-deep-navy px-7 py-4 text-sm font-semibold text-warm-white transition hover:bg-stone-blue hover:text-deep-navy active:scale-[.97]"
              >
                Lihat Proyek
                <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <a
                href="#kontak"
                className="group flex items-center gap-3 rounded-full border-2 border-deep-navy px-6 py-3.5 text-sm font-semibold text-deep-navy transition hover:bg-deep-navy hover:text-warm-white active:scale-[.97]"
              >
                Hubungi Saya
                <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </Reveal>

          <Reveal delay={440}>
            <div className="mt-12 flex flex-wrap items-center gap-2 border-t-2 border-deep-navy/10 pt-6">
              {TECH_STRIP.map((tech) => (
                <span
                  key={tech}
                  className="border border-deep-navy/25 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[.14em] text-deep-navy/70 transition hover:border-deep-navy hover:bg-deep-navy hover:text-warm-white"
                >
                  {tech}
                </span>
              ))}
            </div>
          </Reveal>
        </div>

        <Reveal
          delay={260}
          variant="scale"
          className="relative mx-auto w-full max-w-[340px] sm:max-w-[400px] lg:ml-auto lg:mr-0 lg:max-w-[460px]"
        >
          <div className="relative">
            <div
              className="absolute -left-5 top-10 hidden h-[80%] w-[70%] bg-deep-navy sm:block"
              aria-hidden="true"
            />

            <div className="relative ml-auto w-[92%] bg-stone-blue pb-24 pl-5 pr-5 pt-12 sm:pb-28 sm:pl-8 sm:pr-8 sm:pt-16">
              <div className="group relative aspect-[4/5] overflow-hidden bg-deep-navy">
                <img
                  src={profilePhoto}
                  alt="Foto Khusnul Khotimah"
                  className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>
            </div>

            <div className="absolute bottom-5 left-0 flex items-center gap-2.5 bg-deep-navy px-4 py-3 text-warm-white shadow-[8px_8px_0_#F4F1EA] sm:bottom-7 sm:left-2 sm:gap-3 sm:px-5">
              <CodeIcon className="h-5 w-5 text-stone-blue" />
              <span className="text-xs font-semibold tracking-wide">Software Engineering</span>
            </div>
          </div>
        </Reveal>
      </div>

      <div
        className="relative overflow-hidden border-y-2 border-deep-navy bg-stone-blue py-2 sm:py-2.5"
        aria-hidden="true"
      >
        <div className="marquee-track flex w-max items-center gap-5 whitespace-nowrap font-display text-xl font-bold uppercase tracking-[-0.02em] text-deep-navy sm:gap-6 sm:text-3xl lg:text-4xl">
          {[...heroRoles, ...heroRoles].map((role, index) => (
            <span key={`${role}-${index}`} className="flex items-center gap-5 sm:gap-6">
              {role}
              <span className="inline-block h-2 w-2 rounded-full bg-deep-navy sm:h-2.5 sm:w-2.5" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
