import Reveal from "../components/Reveal";
import SpotlightCard from "../components/SpotlightCard";
import { useLanguage } from "../context/LanguageContext";

export default function Experiencia() {
  const { t } = useLanguage();
  const experiencias = t.experience.items;

  return (
    <section
      id="experiencia"
      className="relative min-h-screen w-full overflow-hidden bg-[#070b10] flex flex-col justify-between pt-28 pb-10 px-6"
    >
      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[520px] h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />

      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute top-[28%] left-[15%] w-[460px] h-[320px] rounded-full bg-emerald-400/[0.045] blur-[130px]" />
        <div className="absolute bottom-[20%] right-[12%] w-[420px] h-[280px] rounded-full bg-sky-400/[0.03] blur-[130px]" />
      </div>

      <div className="relative z-10 flex-1 flex flex-col justify-center w-full max-w-4xl mx-auto">
        <Reveal className="text-center mb-12">
          <span className="inline-block px-3.5 py-1 rounded-full bg-white/[0.04] border border-white/10 text-xs text-slate-400 tracking-wide shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] mb-4">
            {t.experience.badge}
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-medium text-white tracking-tight">
            {t.experience.title}
          </h2>
        </Reveal>

        <div className="space-y-6">
          {experiencias.map((exp, idx) => (
            <Reveal key={exp.id} delay={120 + idx * 100}>
              <SpotlightCard as="article" className="p-6 sm:p-8">
                <div className="relative z-10">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-5">
                    <div>
                      <div className="flex items-center gap-2.5 mb-1.5">
                        <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.85)]" />
                        <span className="text-xs uppercase tracking-[2px] text-emerald-300/90 font-medium">
                          {exp.empresa}
                        </span>
                      </div>
                      <h3 className="text-xl sm:text-2xl font-medium text-white tracking-tight">
                        {exp.rol}
                      </h3>
                    </div>

                    <span className="inline-flex items-center self-start px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-xs text-slate-400 whitespace-nowrap">
                      {exp.fecha}
                    </span>
                  </div>

                  <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
                    {exp.descripcion}
                  </p>

                  <div className="flex flex-wrap gap-2 mt-6 pt-5 border-t border-white/[0.06]">
                    {exp.tecnologias.map((tech, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 text-xs font-medium text-slate-300 bg-white/[0.04] border border-white/[0.08] rounded-full hover:border-white/20 hover:text-white transition-colors"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>

      <Reveal
        delay={250}
        className="relative z-10 pt-10 hidden md:flex justify-center"
      >
        <a
          href="#proyectos"
          className="flex flex-col items-center gap-2 opacity-50 hover:opacity-100 transition-opacity"
        >
          <span className="text-[10px] uppercase tracking-[3px] text-slate-400">
            {t.experience.scrollNext}
          </span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-emerald-400/80 to-transparent animate-pulse"></div>
        </a>
      </Reveal>
    </section>
  );
}
