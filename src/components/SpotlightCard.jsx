import { useCallback, useState } from "react";

export default function SpotlightCard({
  children,
  className = "",
  accent = "rgba(59, 130, 246, 0.16)",
  style = {},
}) {
  const [pos, setPos] = useState({ x: 50, y: 50 });

  const handleMouseMove = useCallback((e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setPos({ x, y });
  }, []);

  return (
    <div
      className={`spotlight-card ${className}`}
      onMouseMove={handleMouseMove}
      style={style}
    >
      <div
        className="spotlight-card-glow"
        style={{
          background: `radial-gradient(420px circle at ${pos.x}% ${pos.y}%, ${accent}, transparent 68%)`,
        }}
      />
      <div className="spotlight-card-content">{children}</div>
    </div>
  );
}
