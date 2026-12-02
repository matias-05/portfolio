import Cardproyectos from "../components/Cardproyectos";
import Reveal from "../components/Reveal";
import { useLanguage } from "../context/LanguageContext";

export default function Proyectos() {
  const { t } = useLanguage();

  return (
    <section
      id="proyectos"
      className="relative min-h-screen w-full overflow-hidden bg-[#070b10] flex flex-col justify-between pt-24 pb-8 px-4 sm:px-6"
    >
      {/* Separador luminoso sutil arriba */}
      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[520px] h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />

      {/* Iluminación ambiental en dos puntos */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute top-[18%] left-1/2 -translate-x-1/2 w-[900px] h-[340px] rounded-full bg-emerald-400/[0.04] blur-[140px]" />
        <div className="absolute bottom-[15%] right-[10%] w-[450px] h-[280px] rounded-full bg-white/[0.025] blur-[120px]" />
      </div>

      {/* --- CONTENIDO CENTRAL --- */}
      <div className="relative z-10 flex-1 flex flex-col justify-center w-full max-w-[1600px] mx-auto">
        <Reveal className="text-center mb-10">
          <span className="inline-block px-3.5 py-1 rounded-full bg-white/[0.04] border border-white/10 text-xs text-slate-400 tracking-wide shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] mb-3">
            {t.projects.badge}
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-medium text-white tracking-tight">
            {t.projects.title}
          </h2>
        </Reveal>

        <Cardproyectos />
      </div>

      {/* --- BOTÓN HACIA CONTACTO --- */}
      <Reveal
        delay={350}
        className="relative z-10 pt-10 hidden md:flex justify-center"
      >
        <a
          href="#contacto"
          className="flex flex-col items-center gap-2 opacity-50 hover:opacity-100 transition-opacity"
        >
          <span className="text-[10px] uppercase tracking-[3px] text-slate-400">
            {t.projects.scrollNext}
          </span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-emerald-400/80 to-transparent animate-pulse"></div>
        </a>
      </Reveal>
    </section>
  );
}
