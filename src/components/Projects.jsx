import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Bot,
  BrainCircuit,
  Mic,
  Users,
  ArrowUpRight,
  Check,
  Layers,
  Cpu,
} from "lucide-react";
import SpotlightCard from "./SpotlightCard";
import ProjectModal from "./ProjectModal";
import { PROJECTS } from "../data/portfolio";

const PROJECT_ICONS = {
  intellihire: Bot,
  mindfulai: BrainCircuit,
  "hindi-stt": Mic,
  "freelancer-app": Users,
};

const CATEGORIES = ["All", "Agentic AI", "ML / NLP", "Full Stack"];

export default function Projects() {
  const [filter, setFilter] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);

  const visibleProjects = useMemo(() => {
    if (filter === "All") return PROJECTS;
    return PROJECTS.filter((p) => p.category === filter);
  }, [filter]);

  return (
    <section id="projects" className="section-block">
      <div className="section-divider" style={{ marginBottom: "clamp(56px, 7vw, 84px)" }} />
      <div className="container">
        <div className="section-header-row">
          <div>
            <div className="eyebrow" style={{ marginBottom: 12 }}>
              <span className="eyebrow-dot" />
              Selected Work
            </div>
            <h2 className="section-title">
              Systems Built for{" "}
              <span className="gradient-text">Real Impact</span>
            </h2>
          </div>

          <div className="filter-bar" role="tablist" aria-label="Filter projects by category">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={filter === cat}
                className={`filter-pill ${filter === cat ? "active" : ""}`}
                onClick={() => setFilter(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="projects-bento">
          {visibleProjects.map((project, idx) => {
            const Icon = PROJECT_ICONS[project.id] || Layers;
            const isFeaturedWide = project.featured && (filter === "All" || filter === "Agentic AI");
            const nonFeaturedCount = visibleProjects.filter(
              (p) => !(p.featured && (filter === "All" || filter === "Agentic AI"))
            ).length;
            const spanFull = isFeaturedWide || nonFeaturedCount === 1;

            return (
              <motion.div
                key={`${filter}-${project.id}`}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className={spanFull ? "project-featured" : ""}
              >
                <SpotlightCard
                  className={isFeaturedWide ? "luminous" : ""}
                  accent={`${project.accent}26`}
                  tilt={isFeaturedWide ? 2 : 6}
                  style={{ height: "100%" }}
                >
                  <div className="project-card-inner">
                    {isFeaturedWide ? (
                      <div className="project-featured-grid">
                        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
                          <div className="project-top-row">
                            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                              <div
                                className="project-icon-box"
                                style={{
                                  background: `${project.accent}1f`,
                                  border: `1px solid ${project.accent}44`,
                                }}
                              >
                                <Icon size={22} color={project.accent} />
                              </div>
                              <div>
                                <h3 className="project-title">{project.title}</h3>
                                <p className="project-subtitle">{project.subtitle}</p>
                              </div>
                            </div>

                            <span
                              className="project-badge"
                              style={{
                                color: project.accent,
                                background: `${project.accent}1a`,
                                border: `1px solid ${project.accent}40`,
                              }}
                            >
                              {project.badge}
                            </span>
                          </div>

                          <p className="project-desc">{project.summary}</p>

                          <ul className="project-highlights">
                            {project.highlights.map((h) => (
                              <li key={h}>
                                <Check size={14} color={project.accent} style={{ marginTop: 3, flexShrink: 0 }} />
                                <span>{h}</span>
                              </li>
                            ))}
                          </ul>

                          <div className="tech-stack-row">
                            {project.stack.map((tech) => (
                              <span key={tech} className="tech-tag">
                                {tech}
                              </span>
                            ))}
                          </div>

                          <div className="project-links-row">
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
                            <button
                              type="button"
                              onClick={() => setSelectedProject(project)}
                              className="project-link-btn btn-secondary"
                            >
                              <Cpu size={14} color={project.accent} />
                              Architecture
                            </button>
                          </div>
                        </div>

                        {/* Visual 6-pass architecture panel */}
                        <div className="pipeline-box">
                          <div
                            style={{
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "space-between",
                              fontFamily: "var(--font-mono)",
                              fontSize: 11,
                              color: "#94a3b8",
                            }}
                          >
                            <span>AUTONOMOUS 6-PASS ENGINE</span>
                            <span style={{ color: "#34d399" }}>ASYNC · CELERY</span>
                          </div>
                          <div className="pipeline-steps">
                            {project.pipeline.map((step, i) => (
                              <div key={step} className="pipeline-step">
                                <span className="pipeline-index">0{i + 1}</span>
                                <span>{step}</span>
                              </div>
                            ))}
                          </div>
                          <div
                            style={{
                              marginTop: 14,
                              paddingTop: 12,
                              borderTop: "1px solid rgba(255,255,255,0.06)",
                              fontFamily: "var(--font-mono)",
                              fontSize: 11,
                              color: "#64748b",
                              display: "flex",
                              justifyContent: "space-between",
                            }}
                          >
                            <span>Scoring: Vector + Groq LLM</span>
                            <span>Store: PostgreSQL + Redis</span>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <>
                        <div className="project-top-row">
                          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                            <div
                              className="project-icon-box"
                              style={{
                                background: `${project.accent}1f`,
                                border: `1px solid ${project.accent}44`,
                              }}
                            >
                              <Icon size={21} color={project.accent} />
                            </div>
                            <div>
                              <h3 className="project-title">{project.title}</h3>
                              <p className="project-subtitle">{project.subtitle}</p>
                            </div>
                          </div>

                          <span
                            className="project-badge"
                            style={{
                              color: project.accent,
                              background: `${project.accent}1a`,
                              border: `1px solid ${project.accent}40`,
                              flexShrink: 0,
                            }}
                          >
                            {project.badge}
                          </span>
                        </div>

                        <p className="project-desc">{project.summary}</p>

                        {project.benchmarks ? (
                          <div className="benchmark-box">
                            {project.benchmarks.map((b) => (
                              <div key={b.label}>
                                <div
                                  style={{
                                    display: "flex",
                                    justifyContent: "space-between",
                                    flexWrap: "wrap",
                                    gap: "4px 10px",
                                    fontFamily: "var(--font-mono)",
                                    fontSize: 11.5,
                                    marginBottom: 6,
                                  }}
                                >
                                  <span style={{ color: "#cbd5e1" }}>{b.label}</span>
                                  <span style={{ color: "#34d399", fontWeight: 700 }}>
                                    {b.before} → {b.after} ({b.delta})
                                  </span>
                                </div>
                                <div
                                  style={{
                                    height: 5,
                                    borderRadius: 999,
                                    background: "rgba(255,255,255,0.07)",
                                    overflow: "hidden",
                                  }}
                                >
                                  <div
                                    style={{
                                      width: `${100 - b.pct + 30}%`,
                                      height: "100%",
                                      borderRadius: 999,
                                      background: `linear-gradient(90deg, ${project.accent}, #34d399)`,
                                    }}
                                  />
                                </div>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <ul className="project-highlights">
                            {project.highlights.map((h) => (
                              <li key={h}>
                                <Check size={14} color={project.accent} style={{ marginTop: 3, flexShrink: 0 }} />
                                <span>{h}</span>
                              </li>
                            ))}
                          </ul>
                        )}

                        <div className="tech-stack-row">
                          {project.stack.map((tech) => (
                            <span key={tech} className="tech-tag">
                              {tech}
                            </span>
                          ))}
                        </div>

                        <div className="project-links-row">
                          {project.links.map((link) => (
                            <a
                              key={link.label}
                              href={link.href}
                              target="_blank"
                              rel="noreferrer"
                              className="project-link-btn"
                              style={{
                                background: link.primary
                                  ? `${project.accent}20`
                                  : "rgba(255,255,255,0.04)",
                                border: `1px solid ${
                                  link.primary ? `${project.accent}55` : "rgba(255,255,255,0.1)"
                                }`,
                                color: link.primary ? "#f8fafc" : "#cbd5e1",
                              }}
                            >
                              {link.label}
                              <ArrowUpRight size={14} />
                            </a>
                          ))}
                          <button
                            type="button"
                            onClick={() => setSelectedProject(project)}
                            className="project-link-btn btn-secondary"
                          >
                            <Cpu size={14} color={project.accent} />
                            Architecture
                          </button>
                        </div>
                      </>
                    )}
                  </div>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
