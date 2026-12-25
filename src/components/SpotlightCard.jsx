import { useCallback, useEffect, useRef, useState } from "react";

export default function SpotlightCard({
  children,
  className = "",
  accent = "rgba(59, 130, 246, 0.18)",
  tilt = 6.5,
  style = {},
}) {
  const cardRef = useRef(null);
  const [canTilt, setCanTilt] = useState(false);
  const [active, setActive] = useState(false);
  const [state, setState] = useState({
    x: 50,
    y: 50,
    rotX: 0,
    rotY: 0,
    glareAngle: 135,
  });

  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setCanTilt(finePointer && !reduced && tilt > 0);
  }, [tilt]);

  const handleMouseMove = useCallback(
    (e) => {
      const el = cardRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const relX = (e.clientX - rect.left) / rect.width;
      const relY = (e.clientY - rect.top) / rect.height;
      const clampedX = Math.max(0, Math.min(1, relX));
      const clampedY = Math.max(0, Math.min(1, relY));

      const rotY = canTilt ? (clampedX - 0.5) * 2 * tilt : 0;
      const rotX = canTilt ? (0.5 - clampedY) * 2 * tilt : 0;
      const glareAngle = Math.atan2(clampedY - 0.5, clampedX - 0.5) * (180 / Math.PI) + 90;

      setState({
        x: clampedX * 100,
        y: clampedY * 100,
        rotX,
        rotY,
        glareAngle,
      });
    },
    [canTilt, tilt]
  );

  const handleMouseEnter = useCallback(() => {
    setActive(true);
  }, []);

  const handleMouseLeave = useCallback(() => {
    setActive(false);
    setState({ x: 50, y: 50, rotX: 0, rotY: 0, glareAngle: 135 });
  }, []);

  const transformStyle = canTilt
    ? active
      ? `perspective(1050px) rotateX(${state.rotX.toFixed(2)}deg) rotateY(${state.rotY.toFixed(2)}deg) translateY(-4px) scale3d(1.012, 1.012, 1.012)`
      : "perspective(1050px) rotateX(0deg) rotateY(0deg) translateY(0px) scale3d(1, 1, 1)"
    : undefined;

  return (
    <div className="card-3d-stage" style={{ height: style.height }}>
      <div
        ref={cardRef}
        className={`spotlight-card ${active ? "is-tilting" : ""} ${className}`}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        style={{
          ...style,
          transform: transformStyle,
          transition: active
            ? "transform 0.1s cubic-bezier(0.03, 0.98, 0.52, 0.99), border-color 0.25s ease, box-shadow 0.25s ease"
            : "transform 0.45s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.3s ease, box-shadow 0.35s ease",
        }}
      >
        {/* Dynamic cursor-tracked accent radial illumination */}
        <div
          className="spotlight-card-glow"
          style={{
            background: `radial-gradient(460px circle at ${state.x}% ${state.y}%, ${accent}, transparent 65%)`,
          }}
        />

        {/* Specular glass reflection sweep that shifts with 3D tilt angle */}
        <div
          className="spotlight-card-sheen"
          style={{
            background: `linear-gradient(${state.glareAngle.toFixed(0)}deg, rgba(255, 255, 255, 0.09) 0%, rgba(255, 255, 255, 0.02) 32%, transparent 62%)`,
          }}
        />

        {/* Luminous 3D rim border highlight */}
        <div
          className="spotlight-card-rim"
          style={{
            background: `radial-gradient(320px circle at ${state.x}% ${state.y}%, rgba(96, 165, 250, 0.42), rgba(34, 211, 238, 0.16) 40%, transparent 72%)`,
          }}
        />

        <div className="spotlight-card-content">{children}</div>
      </div>
    </div>
  );
}
