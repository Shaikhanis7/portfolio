import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowUpRight, Check, Layers, Cpu, ArrowRight } from "lucide-react";

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="modal-dialog"
            role="dialog"
            aria-modal="true"
            aria-label={`${project.title} architecture blueprint`}
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.96 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-header">
              <div>
                <div
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 8,
                    fontFamily: "var(--font-mono)",
                    fontSize: 11,
                    color: project.accent,
                    textTransform: "uppercase",
                    letterSpacing: "0.12em",
                    marginBottom: 6,
                  }}
                >
                  <Layers size={13} />
                  System Architecture Blueprint
                </div>
                <h3 style={{ fontSize: "clamp(20px, 2.5vw, 26px)", fontWeight: 700, lineHeight: 1.15 }}>
                  {project.title}
                </h3>
                <p style={{ fontSize: 13.5, color: "#94a3b8", marginTop: 3 }}>{project.subtitle}</p>
              </div>

              <button
                type="button"
                className="mobile-icon-btn"
                onClick={onClose}
                aria-label="Close architecture modal"
              >
                <X size={18} />
              </button>
            </div>

            <div className="modal-body">
              <p style={{ color: "#cbd5e1", fontSize: 14.5, lineHeight: 1.72 }}>{project.summary}</p>

              {/* Architecture Flow Diagram */}
              {project.architecture && (
                <div className="arch-diagram">
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      fontFamily: "var(--font-mono)",
                      fontSize: 11,
                      color: "#94a3b8",
                      marginBottom: 14,
                    }}
                  >
                    <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                      <Cpu size={13} color={project.accent} />
                      DATA &amp; EXECUTION FLOW
                    </span>
                    <span style={{ color: "#34d399" }}>{project.badge}</span>
                  </div>

                  <div className="arch-nodes">
                    {project.architecture.map((node, i) => (
                      <div key={node.stage} className="arch-node-wrap">
                        <div
                          className="arch-node"
                          style={{
                            borderColor: `${project.accent}44`,
                            background: `${project.accent}0f`,
                          }}
                        >
                          <div
                            style={{
                              fontFamily: "var(--font-mono)",
                              fontSize: 10,
                              color: project.accent,
                              marginBottom: 4,
                            }}
                          >
                            0{i + 1} · {node.layer}
                          </div>
                          <div style={{ fontWeight: 600, fontSize: 13.5, color: "#f8fafc", marginBottom: 4 }}>
                            {node.stage}
                          </div>
                          <div style={{ fontSize: 12, color: "#94a3b8", lineHeight: 1.5 }}>
                            {node.detail}
                          </div>
                        </div>
                        {i < project.architecture.length - 1 && (
                          <span className="arch-arrow" aria-hidden="true">
                            <ArrowRight size={14} color={project.accent} />
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Engineering Highlights */}
              <div>
                <div
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: 11,
                    color: "#64748b",
                    textTransform: "uppercase",
                    letterSpacing: "0.12em",
                    marginBottom: 10,
                  }}
                >
                  Key Engineering Outcomes
                </div>
                <ul className="project-highlights">
                  {project.highlights.map((h) => (
                    <li key={h} style={{ color: "#cbd5e1", fontSize: 13.5 }}>
                      <Check size={15} color={project.accent} style={{ marginTop: 2, flexShrink: 0 }} />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Stack */}
              <div>
                <div
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: 11,
                    color: "#64748b",
                    textTransform: "uppercase",
                    letterSpacing: "0.12em",
                    marginBottom: 10,
                  }}
                >
                  Technology Stack
                </div>
                <div className="tech-stack-row">
                  {project.stack.map((tech) => (
                    <span key={tech} className="tech-tag">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="modal-footer">
              <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                {project.links.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className={`project-link-btn ${link.primary ? "btn-primary" : "btn-secondary"}`}
                  >
                    {link.label}
                    <ArrowUpRight size={14} />
                  </a>
                ))}
              </div>
              <button type="button" onClick={onClose} className="btn btn-ghost" style={{ fontSize: 13 }}>
                Close (ESC)
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
