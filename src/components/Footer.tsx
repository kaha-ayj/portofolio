import { contact } from "../data/portfolio";
import { scrollToTop } from "../lib/scroll";
import { ArrowUp, GitHubIcon, MailIcon } from "./ui/Icons";

export default function Footer() {
  return (
    <footer className="border-t-4 border-stone-blue bg-deep-navy">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 px-6 py-8 text-sm text-warm-white/65 sm:flex-row lg:px-8">
        <span>© 2026 Khusnul Khotimah</span>

        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
          {contact.github && (
            <a
              href={contact.github}
              target="_blank"
              rel="noreferrer noopener"
              className="group inline-flex items-center gap-2 transition hover:text-warm-white"
            >
              <GitHubIcon className="h-4 w-4 text-stone-blue transition" />
              GitHub
            </a>
          )}
          <a
            href={`mailto:${contact.email}`}
            className="group inline-flex items-center gap-2 transition hover:text-warm-white"
          >
            <MailIcon className="h-4 w-4 text-stone-blue transition" />
            Email
          </a>
        </div>

        <button
          type="button"
          onClick={scrollToTop}
          className="group inline-flex items-center gap-2 rounded-full px-2 py-1 transition hover:text-stone-blue active:scale-95"
        >
          Kembali ke atas
          <ArrowUp className="h-4 w-4 text-stone-blue transition group-hover:-translate-y-0.5" />
        </button>
      </div>
    </footer>
  );
}
