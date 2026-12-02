import { useRef, useState } from "react";

export default function SpotlightCard({
  children,
  className = "",
  as: Component = "div",
}) {
  const cardRef = useRef(null);
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [hovering, setHovering] = useState(false);

  const handleMouseMove = (e) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    setCoords({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <Component
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
      className={`group relative overflow-hidden rounded-2xl bg-white/[0.02] border border-white/[0.08] backdrop-blur-sm transition-all duration-300 hover:border-white/20 hover:bg-white/[0.03] ${className}`}
    >
      {/* Reflejo especular superior */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent opacity-60 group-hover:opacity-100 transition-opacity duration-500" />

      {/* Spotlight radial que sigue al cursor */}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={{
          opacity: hovering ? 1 : 0,
          background: `radial-gradient(420px circle at ${coords.x}px ${coords.y}px, rgba(52, 211, 153, 0.09), transparent 45%)`,
        }}
      />

      {children}
    </Component>
  );
}
