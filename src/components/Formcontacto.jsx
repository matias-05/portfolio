import { useState } from "react";
import SpotlightCard from "./SpotlightCard";
import { useLanguage } from "../context/LanguageContext";

export default function Formcontacto() {
  const [status, setStatus] = useState("");
  const { t } = useLanguage();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("enviando");

    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData.entries());

    try {
      const response = await fetch(
        "https://portfolio-backend-18uo.onrender.com/send-email",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        },
      );

      const result = await response.json();

      if (response.ok) {
        setStatus("success");
        e.target.reset();
      } else {
        console.error("Detalle del error del servidor:", result.error_detail);
        setStatus("error");
      }
    } catch (error) {
      console.error("Error de red:", error);
      setStatus("error");
    }
  };

  return (
    <SpotlightCard className="p-6 sm:p-8">
      <form
        onSubmit={handleSubmit}
        className="relative z-10 text-left space-y-5 w-full"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div className="space-y-2">
            <label
              htmlFor="name"
              className="block text-[11px] uppercase tracking-[1.5px] text-slate-400 font-medium"
            >
              {t.contact.nameLabel}
            </label>
            <input
              id="name"
              type="text"
              name="name"
              required
              className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-emerald-400/40 focus:ring-2 focus:ring-emerald-400/10 focus:bg-white/[0.05] transition-all"
              placeholder={t.contact.namePlaceholder}
            />
          </div>

          <div className="space-y-2">
            <label
              htmlFor="email"
              className="block text-[11px] uppercase tracking-[1.5px] text-slate-400 font-medium"
            >
              {t.contact.emailLabel}
            </label>
            <input
              id="email"
              type="email"
              name="email"
              required
              className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-emerald-400/40 focus:ring-2 focus:ring-emerald-400/10 focus:bg-white/[0.05] transition-all"
              placeholder={t.contact.emailPlaceholder}
            />
          </div>
        </div>

        <div className="space-y-2">
          <label
            htmlFor="message"
            className="block text-[11px] uppercase tracking-[1.5px] text-slate-400 font-medium"
          >
            {t.contact.messageLabel}
          </label>
          <textarea
            id="message"
            name="message"
            rows="5"
            required
            className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-emerald-400/40 focus:ring-2 focus:ring-emerald-400/10 focus:bg-white/[0.05] transition-all resize-none"
            placeholder={t.contact.messagePlaceholder}
          ></textarea>
        </div>

        <button
          type="submit"
          disabled={status === "enviando"}
          className="w-full py-3.5 px-6 rounded-xl bg-white text-[#070b10] hover:bg-slate-200 hover:shadow-[0_0_25px_rgba(255,255,255,0.2)] text-sm font-semibold transition-all active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center justify-center gap-2 cursor-pointer"
        >
          {status === "enviando" ? (
            t.contact.sending
          ) : (
            <>
              {t.contact.submit}
              <svg
                className="w-3.5 h-3.5"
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
            </>
          )}
        </button>

        <div className="text-center min-h-[20px]">
          {status === "success" && (
            <p className="text-emerald-400 text-xs sm:text-sm font-medium animate-fade-up">
              {t.contact.success}
            </p>
          )}
          {status === "error" && (
            <p className="text-rose-400 text-xs sm:text-sm font-medium animate-fade-up">
              {t.contact.error}
            </p>
          )}
        </div>
      </form>
    </SpotlightCard>
  );
}
