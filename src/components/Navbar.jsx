import { useState, useEffect } from "react";
import { useLanguage } from "../context/LanguageContext";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("sobremi");
  const { lang, setLang, t } = useLanguage();

  const navLinks = [
    { name: t.nav.about, href: "#sobremi" },
    { name: t.nav.experience, href: "#experiencia" },
    { name: t.nav.projects, href: "#proyectos" },
    { name: t.nav.contact, href: "#contacto" },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.35 },
    );

    document.querySelectorAll("section").forEach((section) => {
      observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <header className="fixed top-5 inset-x-0 z-50 flex justify-center px-4 pointer-events-none animate-fade-up">
      {/* --- DESKTOP: Píldora flotante con selector de idioma --- */}
      <nav
        aria-label="Navegación principal"
        className="pointer-events-auto relative hidden md:flex items-center gap-1 p-1.5 rounded-full bg-[#0d1219]/75 backdrop-blur-md border border-white/10 shadow-[0_8px_30px_rgba(0,0,0,0.5)] overflow-hidden"
      >
        <div className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent" />

        {navLinks.map((link) => {
          const id = link.href.substring(1);
          const isActive = activeSection === id;

          return (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setActiveSection(id)}
              className={`relative px-4 py-1.5 rounded-full text-sm transition-all duration-300 ${
                isActive
                  ? "bg-white/[0.1] text-white font-medium shadow-[inset_0_1px_0_rgba(255,255,255,0.15)]"
                  : "text-slate-400 hover:text-white hover:bg-white/[0.04]"
              }`}
            >
              {link.name}
            </a>
          );
        })}

        {/* Divisor vertical */}
        <span className="w-px h-4 bg-white/10 mx-1.5" aria-hidden="true" />

        {/* Switch ES / EN */}
        <div
          role="group"
          aria-label="Language selector"
          className="flex items-center p-0.5 rounded-full bg-white/[0.04] border border-white/[0.08]"
        >
          <button
            type="button"
            onClick={() => setLang("es")}
            className={`px-2.5 py-1 rounded-full text-[11px] font-medium tracking-wider transition-all cursor-pointer ${
              lang === "es"
                ? "bg-white text-[#070b10]"
                : "text-slate-400 hover:text-white"
            }`}
          >
            ES
          </button>
          <button
            type="button"
            onClick={() => setLang("en")}
            className={`px-2.5 py-1 rounded-full text-[11px] font-medium tracking-wider transition-all cursor-pointer ${
              lang === "en"
                ? "bg-white text-[#070b10]"
                : "text-slate-400 hover:text-white"
            }`}
          >
            EN
          </button>
        </div>
      </nav>

      {/* --- MOBILE --- */}
      <div className="pointer-events-auto relative w-full max-w-sm md:hidden">
        <div className="relative flex items-center justify-between px-4 py-2.5 rounded-full bg-[#0d1219]/85 backdrop-blur-md border border-white/10 shadow-[0_8px_30px_rgba(0,0,0,0.5)] overflow-hidden">
          <div className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent" />

          <a
            href="#sobremi"
            className="font-serif text-base text-white tracking-tight pl-1"
          >
            Matías Fernández
          </a>

          <div className="flex items-center gap-2">
            {/* Switch compacto en mobile */}
            <div className="flex items-center p-0.5 rounded-full bg-white/[0.04] border border-white/[0.08]">
              <button
                type="button"
                onClick={() => setLang("es")}
                className={`px-2 py-0.5 rounded-full text-[10px] font-medium transition-all ${
                  lang === "es"
                    ? "bg-white text-[#070b10]"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                ES
              </button>
              <button
                type="button"
                onClick={() => setLang("en")}
                className={`px-2 py-0.5 rounded-full text-[10px] font-medium transition-all ${
                  lang === "en"
                    ? "bg-white text-[#070b10]"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                EN
              </button>
            </div>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="flex flex-col justify-center items-center w-8 h-8 relative focus:outline-none"
              aria-label="Abrir menú"
              aria-expanded={isOpen}
            >
              <span
                className={`block absolute h-[1.5px] w-5 bg-slate-200 rounded-full transition-all duration-300 ${
                  isOpen ? "rotate-45" : "-translate-y-1.5"
                }`}
              />
              <span
                className={`block absolute h-[1.5px] w-5 bg-slate-200 rounded-full transition-all duration-300 ${
                  isOpen ? "opacity-0" : "opacity-100"
                }`}
              />
              <span
                className={`block absolute h-[1.5px] w-5 bg-slate-200 rounded-full transition-all duration-300 ${
                  isOpen ? "-rotate-45" : "translate-y-1.5"
                }`}
              />
            </button>
          </div>
        </div>

        <div
          className={`absolute top-16 inset-x-0 p-2 rounded-2xl bg-[#0d1219]/95 backdrop-blur-xl border border-white/10 shadow-2xl flex flex-col gap-1 transition-all duration-200 origin-top ${
            isOpen
              ? "opacity-100 scale-100 translate-y-0"
              : "opacity-0 scale-95 -translate-y-2 pointer-events-none"
          }`}
        >
          {navLinks.map((link) => {
            const id = link.href.substring(1);
            const isActive = activeSection === id;

            return (
              <a
                key={link.href}
                href={link.href}
                onClick={() => {
                  setActiveSection(id);
                  setIsOpen(false);
                }}
                className={`px-4 py-2.5 rounded-xl text-sm transition-colors ${
                  isActive
                    ? "bg-white/[0.09] text-white font-medium"
                    : "text-slate-400 hover:text-white hover:bg-white/[0.04]"
                }`}
              >
                {link.name}
              </a>
            );
          })}
        </div>
      </div>
    </header>
  );
}
