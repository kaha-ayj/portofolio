import { useEffect, useState } from "react";
import { navItems, sectionIds } from "../data/portfolio";
import { useScrolled } from "../hooks/useScrolled";
import { useScrollSpy } from "../hooks/useScrollSpy";
import { ArrowUpRight } from "./ui/Icons";
import Logo from "./ui/Logo";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const scrolled = useScrolled(20);
  const activeId = useScrollSpy(sectionIds);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    const onScroll = () => setMenuOpen(false);

    document.addEventListener("keydown", onKeyDown);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("scroll", onScroll);
    };
  }, [menuOpen]);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onChange = () => {
      if (desktop.matches) setMenuOpen(false);
    };
    desktop.addEventListener("change", onChange);
    return () => desktop.removeEventListener("change", onChange);
  }, []);

  return (
    <header>
      <nav
        className="fixed inset-x-0 top-0 z-50 border-b-2 border-stone-blue bg-deep-navy"
        aria-label="Navigasi utama"
      >
        <div
          className={`mx-auto flex max-w-6xl items-center justify-between px-6 transition-[height] duration-300 lg:px-8 ${
            scrolled ? "h-16" : "h-20"
          }`}
        >
          <a
            href="#tentang"
            onClick={() => setMenuOpen(false)}
            aria-label="Khusnul Khotimah — ke bagian tentang"
            className="rounded-lg"
          >
            <Logo />
          </a>

          <div className="hidden items-center gap-6 text-sm lg:flex xl:gap-8">
            {navItems.map((item) => {
              const active = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  aria-current={active ? "location" : undefined}
                  className={`group relative py-1 font-medium transition ${
                    active ? "text-warm-white" : "text-warm-white/65 hover:text-warm-white"
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute -bottom-1 left-0 h-[3px] bg-stone-blue transition-all duration-300 ${
                      active ? "w-full opacity-100" : "w-0 opacity-0 group-hover:w-full group-hover:opacity-100"
                    }`}
                  />
                </a>
              );
            })}
          </div>

          <a
            href="#kontak"
            className="group hidden items-center gap-2 rounded-full bg-stone-blue px-5 py-2.5 text-sm font-semibold text-deep-navy transition hover:bg-warm-white hover:text-deep-navy active:scale-[.97] lg:inline-flex"
          >
            Hubungi Saya
            <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? "Tutup menu" : "Buka menu"}
            aria-expanded={menuOpen}
            aria-controls="menu-mobile"
            className="relative flex h-11 w-11 items-center justify-center rounded-full border-2 border-stone-blue/60 text-warm-white transition hover:border-stone-blue hover:bg-stone-blue hover:text-deep-navy active:scale-95 lg:hidden"
          >
            <span className="relative block h-4 w-5" aria-hidden="true">
              <span
                className={`absolute left-0 h-0.5 w-5 bg-current transition-all duration-300 ${
                  menuOpen ? "top-1/2 rotate-45" : "top-0.5"
                }`}
              />
              <span
                className={`absolute left-0 top-1/2 h-0.5 w-5 -translate-y-1/2 bg-current transition-all duration-200 ${
                  menuOpen ? "opacity-0" : "opacity-100"
                }`}
              />
              <span
                className={`absolute left-0 h-0.5 w-5 bg-current transition-all duration-300 ${
                  menuOpen ? "top-1/2 -rotate-45" : "bottom-0.5"
                }`}
              />
            </span>
          </button>
        </div>

        <div
          id="menu-mobile"
          aria-hidden={!menuOpen}
          className={`overflow-hidden border-stone-blue/40 bg-deep-navy transition-all duration-300 ease-out lg:hidden ${
            menuOpen
              ? "max-h-[26rem] border-t-2 opacity-100"
              : "pointer-events-none max-h-0 opacity-0"
          }`}
        >
          <div className="mx-auto max-w-6xl space-y-1 px-6 py-4">
            {navItems.map((item) => {
              const active = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setMenuOpen(false)}
                  tabIndex={menuOpen ? 0 : -1}
                  aria-current={active ? "location" : undefined}
                  className={`flex items-center justify-between px-3 py-2.5 text-sm font-medium transition ${
                    active
                      ? "bg-stone-blue text-deep-navy"
                      : "text-warm-white/70 hover:bg-warm-white/[.06] hover:text-warm-white"
                  }`}
                >
                  {item.label}
                  <ArrowUpRight className={`h-4 w-4 ${active ? "text-deep-navy" : "text-stone-blue"}`} />
                </a>
              );
            })}
            <a
              href="#kontak"
              onClick={() => setMenuOpen(false)}
              tabIndex={menuOpen ? 0 : -1}
              className="mt-3 flex items-center justify-center gap-2 rounded-full bg-stone-blue px-3 py-3 text-sm font-semibold text-deep-navy transition hover:bg-warm-white hover:text-deep-navy active:scale-[.98]"
            >
              Hubungi Saya
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </nav>
    </header>
  );
}
