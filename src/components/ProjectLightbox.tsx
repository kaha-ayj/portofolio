import { useEffect } from "react";
import type { ProjectImage } from "../data/portfolio";
import { ChevronLeft, ChevronRight, CloseIcon } from "./ui/Icons";
import Modal from "./ui/Modal";

type LightboxProps = {
  open: boolean;
  images: ProjectImage[];
  index: number;
  onIndexChange: (index: number) => void;
  onClose: () => void;
  title: string;
};

export default function Lightbox({
  open,
  images,
  index,
  onIndexChange,
  onClose,
  title,
}: LightboxProps) {
  const total = images.length;
  const current = images[index];

  useEffect(() => {
    if (!open || total < 2) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") {
        event.preventDefault();
        onIndexChange((index + 1) % total);
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        onIndexChange((index - 1 + total) % total);
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, index, total, onIndexChange]);

  if (!current) return null;

  return (
    <Modal
      open={open}
      onClose={onClose}
      label={`Pratinjau gambar ${title}`}
      className="max-w-5xl"
      closeOnBackdrop
    >
      <button
        type="button"
        onClick={onClose}
        className="absolute right-3 top-3 z-20 flex h-11 w-11 items-center justify-center rounded-full border-2 border-stone-blue/60 bg-deep-navy/90 text-warm-white backdrop-blur transition hover:border-stone-blue hover:bg-stone-blue hover:text-deep-navy active:scale-95"
        aria-label="Tutup pratinjau"
      >
        <CloseIcon />
      </button>

      <div className="flex flex-col items-center gap-4">
        <div className="flex w-full items-center justify-center border-2 border-stone-blue/50 bg-deep-navy p-3 sm:p-5">
          <img
            src={current.src}
            alt={current.alt}
            className="max-h-[72vh] w-auto max-w-full rounded-lg object-contain"
          />
        </div>

        {total > 1 && (
          <div className="flex w-full items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => onIndexChange((index - 1 + total) % total)}
              className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-stone-blue/60 bg-deep-navy text-warm-white transition hover:border-stone-blue hover:bg-stone-blue hover:text-deep-navy active:scale-95"
              aria-label="Gambar sebelumnya"
            >
              <ChevronLeft />
            </button>

            <div className="flex flex-wrap items-center justify-center gap-2">
              {images.map((image, imageIndex) => (
                <button
                  key={image.src}
                  type="button"
                  onClick={() => onIndexChange(imageIndex)}
                  aria-label={`Lihat gambar ${imageIndex + 1} dari ${total}`}
                  aria-current={imageIndex === index ? "true" : undefined}
                  className={`h-14 w-11 overflow-hidden border-2 bg-deep-navy transition ${
                    imageIndex === index
                      ? "border-stone-blue opacity-100"
                      : "border-warm-white/15 opacity-60 hover:border-stone-blue/60 hover:opacity-100"
                  }`}
                >
                  <img src={image.src} alt="" className="h-full w-full object-contain" />
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => onIndexChange((index + 1) % total)}
              className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-stone-blue/60 bg-deep-navy text-warm-white transition hover:border-stone-blue hover:bg-stone-blue hover:text-deep-navy active:scale-95"
              aria-label="Gambar berikutnya"
            >
              <ChevronRight />
            </button>
          </div>
        )}

        <p className="text-xs font-medium text-warm-white/65" aria-live="polite">
          {index + 1} / {total} — {current.alt}
        </p>
      </div>
    </Modal>
  );
}
