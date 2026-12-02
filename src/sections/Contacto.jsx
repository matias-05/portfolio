import Formcontacto from "../components/Formcontacto";
import Reveal from "../components/Reveal";
import { useLanguage } from "../context/LanguageContext";

export default function Contacto() {
  const { t } = useLanguage();

  return (
    <section
      id="contacto"
      className="relative min-h-screen w-full overflow-hidden bg-[#070b10] flex flex-col justify-between pt-28 pb-10 px-6"
    >
      {/* Separador luminoso sutil arriba */}
      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[520px] h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />

      {/* Luz de horizonte inferior */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="animate-beam absolute -bottom-32 left-1/2 w-[780px] h-[380px] rounded-full bg-emerald-400/[0.06] blur-[140px]" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[360px] h-px bg-gradient-to-r from-transparent via-emerald-300/30 to-transparent" />
      </div>

      {/* --- CONTENIDO CENTRAL --- */}
      <div className="relative z-10 flex-1 flex flex-col justify-center w-full max-w-2xl mx-auto">
        <Reveal className="text-center mb-10">
          <span className="inline-block px-3.5 py-1 rounded-full bg-white/[0.04] border border-white/10 text-xs text-slate-400 tracking-wide shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] mb-4">
            {t.contact.badge}
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-medium text-white tracking-tight mb-4">
            {t.contact.title}
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-lg mx-auto leading-relaxed">
            {t.contact.subtitle}
          </p>
        </Reveal>

        <Reveal delay={140}>
          <Formcontacto />
        </Reveal>
      </div>

      {/* --- CIERRE MINIMALISTA --- */}
      <footer className="relative z-10 pt-14 w-full max-w-2xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500 border-t border-white/[0.06] mt-14">
        <p>© {new Date().getFullYear()} Matías Fernández</p>
        <a
          href="#sobremi"
          className="inline-flex items-center gap-1.5 text-slate-400 hover:text-white transition-colors"
        >
          {t.contact.backToTop}
          <svg
            className="w-3.5 h-3.5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M5 15l7-7 7 7"
            />
          </svg>
        </a>
      </footer>
    </section>
  );
}
