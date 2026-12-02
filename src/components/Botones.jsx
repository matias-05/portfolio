import { useLanguage } from "../context/LanguageContext";

export default function Botones() {
  const { t } = useLanguage();

  return (
    <div className="flex flex-wrap items-center justify-center gap-3.5 w-full">
      <a
        href="https://www.linkedin.com/in/mat%C3%ADas-fernandez/"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-xl bg-white text-[#070b10] text-sm font-semibold hover:bg-slate-200 hover:shadow-[0_0_25px_rgba(255,255,255,0.2)] transition-all active:scale-[0.98] shadow-lg shadow-white/5 whitespace-nowrap"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
          <rect x="2" y="9" width="4" height="12" />
          <circle cx="4" cy="4" r="2" />
        </svg>
        LinkedIn
      </a>

      <a
        href={t.hero.cvFile}
        download={t.hero.cvFileName}
        className="inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-xl bg-white/[0.03] border border-white/10 text-slate-200 text-sm font-medium hover:bg-white/[0.08] hover:border-white/20 hover:text-white hover:shadow-[0_0_20px_rgba(52,211,153,0.12)] transition-all active:scale-[0.98] whitespace-nowrap"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-slate-400"
        >
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v4" />
          <polyline points="7 10 12 15 17 10" />
          <line x1="12" y1="15" x2="12" y2="3" />
        </svg>
        {t.hero.downloadCv}
      </a>
    </div>
  );
}
