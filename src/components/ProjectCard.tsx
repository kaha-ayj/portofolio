import type { KeyboardEvent } from "react";
import type { Project } from "../data/portfolio";
import { ArrowUpRight } from "./ui/Icons";

type ProjectCardProps = {
  project: Project;
  onOpen: () => void;
};

export default function ProjectCard({ project, onOpen }: ProjectCardProps) {
  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onOpen();
    }
  };

  // Alternate the surface treatment per project so the showcase feels editorial,
  // not like two identical dark cards.
  const blueTone = project.id === "peteng";

  return (
    <article
      role="button"
      tabIndex={0}
      aria-haspopup="dialog"
      aria-label={`Lihat detail proyek ${project.title}`}
      onClick={onOpen}
      onKeyDown={handleKeyDown}
      className={`group flex h-full cursor-pointer flex-col overflow-hidden transition duration-300 hover:-translate-y-1.5 focus-visible:outline-offset-4 ${
        blueTone
          ? "bg-stone-blue text-deep-navy hover:shadow-[10px_10px_0_#F4F1EA]"
          : "bg-warm-white text-deep-navy hover:shadow-[10px_10px_0_#639FC2]"
      }`}
    >
      <div
        className={`relative h-80 shrink-0 overflow-hidden ${
          blueTone ? "bg-deep-navy" : "bg-stone-blue"
        }`}
      >
        <span
          className={`absolute left-5 top-4 z-20 px-2.5 py-1 text-[11px] font-bold tracking-[.12em] ${
            blueTone ? "bg-warm-white text-deep-navy" : "bg-deep-navy text-warm-white"
          }`}
        >
          {project.number}
        </span>

        <div
          className="absolute inset-0 grid grid-cols-3 gap-3 p-5"
          aria-hidden="true"
        >
          {project.images.map((image, index) => (
            <div
              key={image.src}
              className={`flex min-w-0 items-center justify-center overflow-hidden border-2 transition duration-500 ${
                blueTone
                  ? "border-stone-blue bg-warm-white group-hover:border-warm-white"
                  : "border-deep-navy bg-deep-navy group-hover:border-warm-white"
              }`}
              style={{ transitionDelay: `${index * 40}ms` }}
            >
              <img
                src={image.src}
                alt=""
                loading="lazy"
                className="h-full w-full object-contain transition duration-500 group-hover:scale-[1.04]"
              />
            </div>
          ))}
        </div>

        <div
          className={`pointer-events-none absolute inset-x-0 bottom-0 z-20 flex justify-end p-4 opacity-0 transition duration-300 group-hover:opacity-100 ${
            blueTone ? "bg-deep-navy/80" : "bg-stone-blue/90"
          }`}
        >
          <span
            className={`rounded-full px-3 py-1.5 text-[11px] font-semibold backdrop-blur ${
              blueTone ? "bg-warm-white text-deep-navy" : "bg-deep-navy text-warm-white"
            }`}
          >
            Klik untuk detail
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="font-display text-2xl font-bold leading-tight tracking-[-0.02em] text-deep-navy">
              {project.title}
            </h3>
            <p
              className={`mt-1.5 text-[11px] font-semibold uppercase tracking-[.14em] ${
                blueTone ? "text-deep-navy/65" : "text-deep-navy/55"
              }`}
            >
              {project.categories.join(" · ")}
            </p>
          </div>
          <ArrowUpRight className="h-6 w-6 shrink-0 text-deep-navy transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </div>

        <p
          className={`mt-4 line-clamp-3 flex-1 text-sm leading-6 ${
            blueTone ? "text-deep-navy/80" : "text-deep-navy/75"
          }`}
        >
          {project.summary}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.tech.map((tech) => (
            <span
              key={tech}
              className={`rounded-full border px-3 py-1 text-[11px] font-medium transition ${
                blueTone
                  ? "border-deep-navy/30 bg-transparent text-deep-navy/85 group-hover:border-deep-navy"
                  : "border-deep-navy/20 bg-transparent text-deep-navy/75 group-hover:border-deep-navy"
              }`}
            >
              {tech}
            </span>
          ))}
        </div>

        <span
          className={`mt-6 inline-flex items-center gap-2 self-start border-b-2 pb-0.5 text-xs font-bold uppercase tracking-[.12em] text-deep-navy ${
            blueTone ? "border-deep-navy" : "border-stone-blue"
          }`}
        >
          Lihat detail proyek
          <ArrowUpRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
    </article>
  );
}
