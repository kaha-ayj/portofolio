import type { ReactNode } from "react";
import { skillGroups } from "../data/portfolio";
import {
  DatabaseIcon,
  LayoutIcon,
  ServerIcon,
  SmartphoneIcon,
  WrenchIcon,
} from "./ui/Icons";
import Reveal from "./ui/Reveal";
import SectionTitle from "./ui/SectionTitle";

const groupIcons: Record<string, ReactNode> = {
  frontend: <LayoutIcon />,
  backend: <ServerIcon />,
  mobile: <SmartphoneIcon />,
  database: <DatabaseIcon />,
  tools: <WrenchIcon />,
};

type CardTone = "navy" | "blue" | "paper";

const groupTones: Record<string, CardTone> = {
  frontend: "navy",
  backend: "blue",
  mobile: "paper",
  database: "blue",
  tools: "navy",
};

const cardStyles: Record<
  CardTone,
  { card: string; icon: string; title: string; desc: string; chip: string }
> = {
  navy: {
    card: "border-2 border-deep-navy bg-deep-navy text-warm-white",
    icon: "bg-stone-blue text-deep-navy group-hover:bg-warm-white",
    title: "text-warm-white",
    desc: "text-warm-white/75",
    chip: "border border-warm-white/25 text-warm-white/80 hover:border-stone-blue hover:bg-stone-blue hover:text-deep-navy",
  },
  blue: {
    card: "border-2 border-stone-blue bg-stone-blue text-deep-navy",
    icon: "bg-deep-navy text-stone-blue group-hover:bg-warm-white group-hover:text-deep-navy",
    title: "text-deep-navy",
    desc: "text-deep-navy/80",
    chip: "border border-deep-navy/30 text-deep-navy hover:border-deep-navy hover:bg-deep-navy hover:text-warm-white",
  },
  paper: {
    card: "border-2 border-deep-navy bg-warm-white text-deep-navy",
    icon: "bg-stone-blue text-deep-navy group-hover:bg-deep-navy group-hover:text-stone-blue",
    title: "text-deep-navy",
    desc: "text-deep-navy/75",
    chip: "border border-deep-navy/25 text-deep-navy hover:border-deep-navy hover:bg-deep-navy hover:text-warm-white",
  },
};

export default function Skills() {
  return (
    <section id="keahlian" className="relative bg-warm-white text-deep-navy">
      <div className="section">
        <Reveal>
          <SectionTitle tone="light" eyebrow="TEKNOLOGI & ALAT" title="Kemampuan dan tools yang saya gunakan." index="02" />
        </Reveal>

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, index) => {
            const tone = cardStyles[groupTones[group.id] ?? "paper"];
            return (
              <Reveal key={group.id} delay={index * 80} className="h-full">
                <article
                  className={`group flex h-full flex-col p-6 transition duration-300 hover:-translate-y-1 ${tone.card}`}
                >
                  <div className="flex items-center gap-3.5">
                    <span
                      className={`flex h-12 w-12 items-center justify-center transition duration-300 ${tone.icon}`}
                    >
                      {groupIcons[group.id] ?? <LayoutIcon />}
                    </span>
                    <h3 className={`font-display text-xl font-bold tracking-[-0.01em] ${tone.title}`}>
                      {group.title}
                    </h3>
                  </div>

                  <p className={`mt-5 text-sm leading-6 ${tone.desc}`}>{group.description}</p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <span
                        key={skill}
                        className={`cursor-default rounded-full px-3 py-1.5 text-xs font-medium transition duration-200 hover:-translate-y-0.5 ${tone.chip}`}
                      >
                        {skill}
                      </span>
                    ))}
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
