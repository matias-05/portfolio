import { useState } from "react";
import profileImg from "../assets/perfil.jpeg";
import Botones from "../components/Botones";
import { useLanguage } from "../context/LanguageContext";

const PARTICLE_COUNT = 14;

function randomBetween(min, max) {
  return Math.random() * (max - min) + min;
}

function getRandomPosition() {
  const zone = Math.random();

  if (zone < 0.42) {
    // Lateral izquierdo
    return { left: randomBetween(6, 28), top: randomBetween(14, 82) };
  }
  if (zone < 0.84) {
    // Lateral derecho
    return { left: randomBetween(72, 94), top: randomBetween(14, 82) };
  }
  // Bordes superior e inferior
  return {
    left: randomBetween(24, 76),
    top: Math.random() < 0.5 ? randomBetween(10, 22) : randomBetween(78, 88),
  };
}

function createParticle(id, prevDuration, prevDelay) {
  const { left, top } = getRandomPosition();
  const isStar = Math.random() < 0.45;
  const duration = prevDuration ?? randomBetween(6.5, 11.5);
  const delay = prevDelay ?? -randomBetween(0, duration);

  return {
    id,
    left,
    top,
    dx: randomBetween(-45, 45),
    dy: randomBetween(-55, -15),
    size: isStar ? randomBetween(12, 26) : randomBetween(4, 8),
    isStar,
    isEmerald: isStar ? true : Math.random() < 0.65,
    maxOpacity: isStar ? randomBetween(0.45, 0.85) : randomBetween(0.35, 0.7),
    duration,
    delay,
  };
}

export default function Sobremi() {
  const { t } = useLanguage();
  const [particles, setParticles] = useState(() =>
    Array.from({ length: PARTICLE_COUNT }, (_, i) => createParticle(i)),
  );

  const respawnParticle = (id) => {
    setParticles((prev) =>
      prev.map((p) =>
        p.id === id ? createParticle(id, p.duration, p.delay) : p,
      ),
    );
  };

  return (
    <section
      id="sobremi"
      className="relative min-h-screen w-full overflow-hidden bg-[#070b10] flex flex-col justify-between pt-28 pb-10 px-6"
    >
      {/* --- FONDO: Iluminación cenital, anillos y partículas dinámicas --- */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="animate-beam absolute -top-32 left-1/2 w-[820px] h-[440px] rounded-full bg-emerald-400/[0.08] blur-[130px]" />
        <div className="absolute top-[18%] left-1/2 -translate-x-1/2 w-[320px] h-[220px] rounded-full bg-white/[0.045] blur-[90px]" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[420px] h-px bg-gradient-to-r from-transparent via-emerald-300/30 to-transparent" />

        {/* Anillos concéntricos */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[340px] h-[340px] md:w-[460px] md:h-[460px] rounded-full border border-white/[0.045]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[540px] h-[540px] md:w-[700px] md:h-[700px] rounded-full border border-white/[0.035]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[760px] h-[760px] md:w-[960px] md:h-[960px] rounded-full border border-white/[0.028]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[980px] h-[980px] md:w-[1220px] md:h-[1220px] rounded-full border border-white/[0.02]" />

        {/* Estrellas y destellos infinitos */}
        {particles.map((p) => (
          <div
            key={p.id}
            onAnimationIteration={() => respawnParticle(p.id)}
            style={{
              left: `${p.left}%`,
              top: `${p.top}%`,
              "--dx": `${p.dx}px`,
              "--dy": `${p.dy}px`,
              "--max-opacity": p.maxOpacity,
              animationDuration: `${p.duration}s`,
              animationDelay: `${p.delay}s`,
            }}
            className="animate-star-life absolute will-change-transform"
          >
            {p.isStar ? (
              <svg
                style={{ width: `${p.size}px`, height: `${p.size}px` }}
                className="text-emerald-300 drop-shadow-[0_0_10px_rgba(110,231,183,0.55)]"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M12 0L14.3 9.7L24 12L14.3 14.3L12 24L9.7 14.3L0 12L9.7 9.7L12 0Z" />
              </svg>
            ) : (
              <span
                style={{ width: `${p.size}px`, height: `${p.size}px` }}
                className={`block rounded-full ${
                  p.isEmerald
                    ? "bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.75)]"
                    : "bg-white/80 shadow-[0_0_6px_rgba(255,255,255,0.45)]"
                }`}
              />
            )}
          </div>
        ))}
      </div>

      {/* --- CONTENIDO CENTRAL (HERO) --- */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center text-center max-w-3xl mx-auto">
        <div
          style={{ animationDelay: "80ms" }}
          className="animate-fade-up relative mb-4"
        >
          <div className="absolute -inset-2 rounded-full bg-emerald-400/15 blur-xl" />
          <div className="relative w-16 h-16 md:w-20 md:h-20 rounded-full overflow-hidden border border-white/20 bg-slate-900 shadow-lg shadow-black/60">
            <img
              src={profileImg}
              alt="Matías Fernández - Full Stack Developer"
              className="w-full h-full object-cover object-bottom"
            />
          </div>
        </div>

        <div
          style={{ animationDelay: "180ms" }}
          className="animate-fade-up inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 backdrop-blur-sm shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] mb-7"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]"></span>
          </span>
          <span className="text-xs text-slate-300 font-medium tracking-wide">
            {t.hero.available}
          </span>
        </div>

        <h1
          style={{ animationDelay: "280ms" }}
          className="animate-fade-up font-serif text-4xl sm:text-5xl md:text-6xl font-medium text-white tracking-tight leading-[1.12] mb-5"
        >
          Matías Fernández
          <span className="block bg-gradient-to-b from-white to-slate-400 bg-clip-text text-transparent mt-1">
            {t.hero.role}
          </span>
        </h1>

        <p
          style={{ animationDelay: "380ms" }}
          className="animate-fade-up text-sm sm:text-base text-slate-400 max-w-xl leading-relaxed mb-9"
        >
          {t.hero.bio}
        </p>

        <div
          style={{ animationDelay: "480ms" }}
          className="animate-fade-up w-full"
        >
          <Botones />
        </div>
      </div>

      {/* --- BOTÓN HACIA LA SIGUIENTE SECCIÓN --- */}
      <div
        style={{ animationDelay: "620ms" }}
        className="animate-fade-up relative z-10 pt-8 hidden md:flex justify-center"
      >
        <a
          href="#experiencia"
          className="flex flex-col items-center gap-2 opacity-50 hover:opacity-100 transition-opacity"
        >
          <span className="text-[10px] uppercase tracking-[3px] text-slate-400">
            {t.hero.scrollNext}
          </span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-emerald-400/80 to-transparent animate-pulse"></div>
        </a>
      </div>
    </section>
  );
}
