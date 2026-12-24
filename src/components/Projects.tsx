import { useMemo, useState } from "react";
import { projects, type Project } from "../data/portfolio";
import ProjectCard from "./ProjectCard";
import ProjectModal from "./ProjectModal";
import Reveal from "./ui/Reveal";
import SectionTitle from "./ui/SectionTitle";

const ALL = "Semua";

export default function Projects() {
  const [filter, setFilter] = useState(ALL);
  const [selected, setSelected] = useState<Project | null>(null);

  const filters = useMemo(
    () => [ALL, ...Array.from(new Set(projects.flatMap((project) => project.tech)))],
    [],
  );

  const visibleProjects = useMemo(
    () =>
      filter === ALL
        ? projects
        : projects.filter((project) => project.tech.includes(filter)),
    [filter],
  );

  return (
    <section id="proyek" className="relative bg-deep-navy text-warm-white">
      <div className="section">
        <Reveal>
          <SectionTitle tone="dark" eyebrow="KARYA PILIHAN" title="Proyek yang saya bangun." index="01" />
        </Reveal>

        <Reveal delay={80}>
          <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div
              className="flex flex-wrap gap-2"
              role="group"
              aria-label="Filter proyek berdasarkan teknologi"
            >
              {filters.map((tech) => {
                const active = filter === tech;
                const count =
                  tech === ALL
                    ? projects.length
                    : projects.filter((project) => project.tech.includes(tech)).length;

                return (
                  <button
                    key={tech}
                    type="button"
                    onClick={() => setFilter(tech)}
                    aria-pressed={active}
                    className={`group inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium transition active:scale-95 ${
                      active
                        ? "border-stone-blue bg-stone-blue text-deep-navy hover:border-warm-white hover:bg-warm-white hover:text-deep-navy"
                        : "border-warm-white/25 bg-transparent text-warm-white/75 hover:border-warm-white hover:text-warm-white"
                    }`}
                  >
                    {tech}
                    <span
                      className={`rounded-full px-1.5 py-0.5 text-[10px] font-semibold tabular-nums ${
                        active ? "bg-deep-navy text-warm-white" : "bg-warm-white/10 text-warm-white/70"
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            <p className="text-xs font-medium text-warm-white/60" aria-live="polite">
              Menampilkan {visibleProjects.length} dari {projects.length} proyek
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 items-stretch gap-6 md:grid-cols-2">
          {visibleProjects.map((project, index) => (
            <Reveal
              key={`${filter}-${project.id}`}
              delay={index * 90}
              className="h-full"
            >
              <ProjectCard project={project} onOpen={() => setSelected(project)} />
            </Reveal>
          ))}
        </div>

        {visibleProjects.length === 0 && (
          <div className="mt-8 border-2 border-dashed border-warm-white/25 px-6 py-12 text-center">
            <p className="text-sm text-warm-white/75">
              Belum ada proyek dengan teknologi <span className="font-semibold text-stone-blue">{filter}</span>.
            </p>
            <button
              type="button"
              onClick={() => setFilter(ALL)}
              className="mt-4 rounded-full bg-stone-blue px-5 py-2 text-xs font-semibold text-deep-navy transition hover:bg-warm-white active:scale-95"
            >
              Tampilkan semua proyek
            </button>
          </div>
        )}

        {selected && (
          <ProjectModal
            key={selected.id}
            project={selected}
            onClose={() => setSelected(null)}
          />
        )}
      </div>
    </section>
  );
}
