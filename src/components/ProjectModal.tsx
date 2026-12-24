import { useState } from "react";
import type { Project } from "../data/portfolio";
import { ArrowUpRight, CheckIcon } from "./ui/Icons";
import Modal, { ModalCloseButton } from "./ui/Modal";
import Lightbox from "./ProjectLightbox";

type ProjectModalProps = {
  project: Project;
  onClose: () => void;
};

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [activeImage, setActiveImage] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const current = project.images[activeImage] ?? project.images[0];

  return (
    <>
      <Modal
        open
        onClose={onClose}
        labelledBy="project-modal-title"
        interactive={lightboxIndex === null}
        className="max-h-[92vh] max-w-4xl overflow-y-auto border-2 border-stone-blue/50 bg-deep-navy text-warm-white shadow-[0_32px_80px_-32px_rgba(6,43,67,0.95)]"
      >
        <div className="sticky top-0 z-20 flex items-center justify-between gap-4 border-b-2 border-stone-blue/40 bg-deep-navy/95 px-5 py-4 backdrop-blur sm:px-7">
          <div className="flex min-w-0 items-center gap-3">
            <span className="bg-stone-blue px-2 py-0.5 text-[11px] font-bold tracking-[.12em] text-deep-navy">
              {project.number}
            </span>
            <div className="min-w-0">
              <h3 id="project-modal-title" className="truncate font-display text-lg font-bold tracking-[-0.015em] sm:text-xl">
                {project.title}
              </h3>
              <p className="truncate text-[11px] uppercase tracking-[.14em] text-warm-white/65">
                {project.categories.join(" · ")} · {project.year}
              </p>
            </div>
          </div>
          <ModalCloseButton onClick={onClose} />
        </div>

        <div className="grid gap-7 p-5 sm:p-7 lg:grid-cols-[1.05fr_1fr]">
          <div>
            <button
              type="button"
              onClick={() => setLightboxIndex(activeImage)}
              className="group relative flex h-60 w-full items-center justify-center overflow-hidden border-2 border-warm-white/15 bg-deep-navy transition hover:border-stone-blue sm:h-72"
              aria-label={`Perbesar pratinjau ${project.title}`}
            >
              {current && (
                <img
                  src={current.src}
                  alt={current.alt}
                  className="h-full w-full object-contain p-2 transition duration-500 group-hover:scale-[1.02]"
                />
              )}
              <span className="absolute bottom-3 right-3 rounded-full bg-stone-blue px-3 py-1.5 text-[11px] font-semibold text-deep-navy opacity-0 transition group-hover:opacity-100">
                Klik untuk memperbesar
              </span>
            </button>

            <div className="mt-3 grid grid-cols-3 gap-3">
              {project.images.map((image, index) => (
                <button
                  key={image.src}
                  type="button"
                  onClick={() => setActiveImage(index)}
                  aria-label={`Tampilkan ${image.alt}`}
                  aria-current={index === activeImage ? "true" : undefined}
                  className={`h-20 overflow-hidden border-2 bg-deep-navy transition ${
                    index === activeImage
                      ? "border-stone-blue"
                      : "border-warm-white/15 opacity-60 hover:border-stone-blue/60 hover:opacity-100"
                  }`}
                >
                  <img src={image.src} alt="" loading="lazy" className="h-full w-full object-contain" />
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col">
            <p className="text-sm leading-7 text-warm-white/75">{project.description}</p>

            <h4 className="mt-6 text-xs font-bold uppercase tracking-[.16em] text-stone-blue">
              Fitur utama
            </h4>
            <ul className="mt-3 space-y-2.5">
              {project.features.map((feature) => (
                <li key={feature} className="flex gap-2.5 text-sm leading-6 text-warm-white/75">
                  <CheckIcon className="mt-1 h-4 w-4 shrink-0 text-stone-blue" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>

            <h4 className="mt-6 text-xs font-bold uppercase tracking-[.16em] text-stone-blue">
              Teknologi
            </h4>
            <div className="mt-3 flex flex-wrap gap-2">
              {project.tech.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-warm-white/25 px-3 py-1 text-[11px] text-warm-white/85 transition hover:border-stone-blue hover:bg-stone-blue hover:text-deep-navy"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="group inline-flex items-center gap-2 rounded-full bg-stone-blue px-5 py-2.5 text-sm font-semibold text-deep-navy transition hover:bg-warm-white hover:text-deep-navy active:scale-[.97]"
                >
                  {project.repoLabel ?? "Lihat repository"}
                  <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              )}
              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-2 rounded-full border-2 border-warm-white/25 px-5 py-2.5 text-sm font-semibold text-warm-white transition hover:border-stone-blue hover:bg-stone-blue hover:text-deep-navy active:scale-[.97]"
                >
                  Buka demo
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              )}
            </div>

            {!project.repoUrl && !project.demoUrl && (
              <p className="mt-6 text-xs text-warm-white/65">
                Tautan demo dan repository belum tersedia untuk proyek ini.
              </p>
            )}
          </div>
        </div>
      </Modal>

      <Lightbox
        open={lightboxIndex !== null}
        images={project.images}
        index={lightboxIndex ?? 0}
        onIndexChange={setLightboxIndex}
        onClose={() => setLightboxIndex(null)}
        title={project.title}
      />
    </>
  );
}
