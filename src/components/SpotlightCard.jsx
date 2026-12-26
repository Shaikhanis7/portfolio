import { useCallback, useEffect, useRef, useState } from "react";

export default function SpotlightCard({
  children,
  className = "",
  accent = "rgba(59, 130, 246, 0.18)",
  tilt = 6.5,
  style = {},
}) {
  const stageRef = useRef(null);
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
      const stage = stageRef.current;
      if (!stage) return;
      const rect = stage.getBoundingClientRect();
      const relX = (e.clientX - rect.left) / rect.width;
      const relY = (e.clientY - rect.top) / rect.height;
      const clampedX = Math.max(0, Math.min(1, relX));
      const clampedY = Math.max(0, Math.min(1, relY));

      const overInteractive = Boolean(
        e.target instanceof Element &&
          e.target.closest("a, button, input, textarea, select, iframe")
      );

      const glareAngle = Math.atan2(clampedY - 0.5, clampedX - 0.5) * (180 / Math.PI) + 90;

      setState((prev) => ({
        x: clampedX * 100,
        y: clampedY * 100,
        // Freeze tilt angle while hovering buttons/links so their hit-box never shifts under the cursor
        rotX: canTilt ? (overInteractive ? prev.rotX : (0.5 - clampedY) * 2 * tilt) : 0,
        rotY: canTilt ? (overInteractive ? prev.rotY : (clampedX - 0.5) * 2 * tilt) : 0,
        glareAngle,
      }));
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
      ? `perspective(1050px) rotateX(${state.rotX.toFixed(2)}deg) rotateY(${state.rotY.toFixed(2)}deg)`
      : "perspective(1050px) rotateX(0deg) rotateY(0deg)"
    : undefined;

  return (
    <div
      ref={stageRef}
      className={canTilt ? "card-3d-stage" : undefined}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{ height: style.height }}
    >
      <div
        className={`spotlight-card ${canTilt ? "" : "no-tilt"} ${active ? "is-tilting" : ""} ${className}`}
        style={{
          ...style,
          transform: transformStyle,
          transition: active
            ? "transform 0.14s cubic-bezier(0.03, 0.98, 0.52, 0.99), border-color 0.25s ease, box-shadow 0.25s ease"
            : "transform 0.45s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.3s ease, box-shadow 0.35s ease",
        }}
      >
        <div
          className="spotlight-card-glow"
          style={{
            background: `radial-gradient(460px circle at ${state.x}% ${state.y}%, ${accent}, transparent 65%)`,
          }}
        />

        <div
          className="spotlight-card-sheen"
          style={{
            background: `linear-gradient(${state.glareAngle.toFixed(0)}deg, rgba(255, 255, 255, 0.085) 0%, rgba(255, 255, 255, 0.02) 32%, transparent 62%)`,
          }}
        />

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
