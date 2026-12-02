import { PROJECTS } from "../constants";
import Reveal from "./Reveal";
import SpotlightCard from "./SpotlightCard";
import { useLanguage } from "../context/LanguageContext";

export default function Cardproyectos() {
  const { t } = useLanguage();

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
      {PROJECTS.map((project, index) => (
        <Reveal key={project.id} delay={index * 80} className="flex">
          <SpotlightCard
            as="article"
            className="flex flex-col w-full hover:-translate-y-1.5 hover:shadow-[0_18px_40px_rgba(0,0,0,0.45)]"
          >
            {/* Imagen del proyecto */}
            <div className="relative h-36 overflow-hidden bg-[#0c1118] border-b border-white/[0.06] shrink-0">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070b10]/60 via-transparent to-transparent" />
            </div>

            {/* Cuerpo de la tarjeta */}
            <div className="relative z-10 p-4 flex flex-col flex-1">
              <h3 className="text-base font-medium text-white tracking-tight mb-1.5">
                {project.title}
              </h3>

              <p className="text-slate-400 mb-4 text-xs leading-relaxed line-clamp-3 lg:min-h-[60px]">
                {t.projects.descriptions[project.id] || project.description}
              </p>

              {/* Stack agrupado y alineado */}
              <div className="flex flex-col gap-2.5 mb-5 flex-1">
                {project.frontend && project.frontend.length > 0 && (
                  <div>
                    <span className="text-[9px] uppercase tracking-[1.5px] text-slate-500 font-medium">
                      Frontend
                    </span>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {project.frontend.map((tech) => (
                        <span
                          key={tech}
                          className="text-[10px] text-slate-300 bg-white/[0.04] px-2 py-0.5 rounded-full border border-white/[0.08]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {project.backend && project.backend.length > 0 && (
                  <div>
                    <span className="text-[9px] uppercase tracking-[1.5px] text-slate-500 font-medium">
                      Backend
                    </span>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {project.backend.map((tech) => (
                        <span
                          key={tech}
                          className="text-[10px] text-slate-300 bg-white/[0.04] px-2 py-0.5 rounded-full border border-white/[0.08]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {project.db && project.db.length > 0 && (
                  <div className="lg:mt-auto">
                    <span className="text-[9px] uppercase tracking-[1.5px] text-slate-500 font-medium">
                      Database
                    </span>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {project.db.map((tech) => (
                        <span
                          key={tech}
                          className="text-[10px] text-slate-300 bg-white/[0.04] px-2 py-0.5 rounded-full border border-white/[0.08]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Acciones */}
              <div className="flex gap-2 pt-3.5 border-t border-white/[0.06] mt-auto">
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center justify-center gap-1.5 py-2 px-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-slate-200 hover:bg-white/[0.1] hover:border-white/25 hover:text-white text-[11px] font-medium whitespace-nowrap transition-all active:scale-[0.98] ${
                    project.linkPag ? "flex-1" : "w-full"
                  }`}
                >
                  <svg
                    className="w-3.5 h-3.5 text-slate-400 shrink-0"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                  </svg>
                  GitHub
                </a>

                {project.linkPag && (
                  <a
                    href={project.linkPag}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-1 py-2 px-2.5 rounded-xl bg-white text-[#070b10] hover:bg-slate-200 hover:shadow-[0_0_20px_rgba(255,255,255,0.2)] text-[11px] font-semibold whitespace-nowrap transition-all active:scale-[0.98]"
                  >
                    {t.projects.viewWeb}
                    <svg
                      className="w-3 h-3 shrink-0"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2.2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M7 17L17 7M17 7H7M17 7v10"
                      />
                    </svg>
                  </a>
                )}
              </div>
            </div>
          </SpotlightCard>
        </Reveal>
      ))}
    </div>
  );
}
