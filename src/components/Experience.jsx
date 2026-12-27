import { motion } from "framer-motion";
import { Calendar, MapPin, ChevronRight, GraduationCap, Award } from "lucide-react";
import SpotlightCard from "./SpotlightCard";
import { EDUCATION, EXPERIENCE } from "../data/portfolio";

export default function Experience() {
  return (
    <section id="experience" className="section-block">
      <div className="section-divider" style={{ marginBottom: "clamp(56px, 7vw, 84px)" }} />
      <div className="container">
        <div className="section-header">
          <div className="eyebrow">
            <span className="eyebrow-dot" />
            Track Record
          </div>
          <h2 className="section-title">
            Experience & <span className="gradient-text">Education</span>
          </h2>
          <p className="section-subtitle">
            Hands-on production engineering across full-stack web applications, multi-agent LLM orchestration, and containerized cloud deployments.
          </p>
        </div>

        {/* Work Experience Timeline */}
        <div className="exp-timeline">
        {EXPERIENCE.map((item, idx) => (
          <motion.div
            key={item.company}
            className="exp-timeline-item"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.5, delay: idx * 0.08 }}
          >
            <div className="exp-timeline-rail" aria-hidden="true">
              <span className={`exp-timeline-node ${item.current ? "live" : ""}`} />
              {idx < EXPERIENCE.length - 1 && <span className="exp-timeline-line" />}
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
            <SpotlightCard
              accent={item.current ? "rgba(52, 211, 153, 0.16)" : "rgba(59, 130, 246, 0.16)"}
              tilt={3.2}
            >
              <div className="exp-card-body">
                <div className="exp-header">
                  <div className="exp-company-wrap">
                    <div
                      className="exp-monogram"
                      style={
                        item.current
                          ? {
                              background: "linear-gradient(135deg, rgba(16, 185, 129, 0.25), rgba(34, 211, 238, 0.16))",
                              borderColor: "rgba(52, 211, 153, 0.4)",
                            }
                          : undefined
                      }
                    >
                      {item.monogram}
                    </div>
                    <div>
                      <h3 style={{ fontSize: "clamp(19px, 2.4vw, 23px)", fontWeight: 700, marginBottom: 4 }}>
                        {item.role}
                      </h3>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          flexWrap: "wrap",
                          gap: 12,
                          fontSize: 13.5,
                          color: "#94a3b8",
                        }}
                      >
                        <span style={{ color: "#f8fafc", fontWeight: 600 }}>{item.company}</span>
                        <span style={{ display: "inline-flex", alignItems: "center", gap: 5 }}>
                          <MapPin size={13} color="#64748b" />
                          {item.location}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
                    <span
                      style={{
                        fontFamily: "var(--font-mono)",
                        fontSize: 11,
                        fontWeight: 600,
                        color: item.current ? "#34d399" : "#60a5fa",
                        background: item.current ? "rgba(16, 185, 129, 0.12)" : "rgba(59, 130, 246, 0.14)",
                        border: `1px solid ${item.current ? "rgba(52, 211, 153, 0.35)" : "rgba(59, 130, 246, 0.32)"}`,
                        padding: "5px 12px",
                        borderRadius: 999,
                      }}
                    >
                      {item.type}
                    </span>
                    <span
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 6,
                        fontFamily: "var(--font-mono)",
                        fontSize: 12,
                        color: "#94a3b8",
                      }}
                    >
                      <Calendar size={13} color="#64748b" />
                      {item.period}
                    </span>
                  </div>
                </div>

                <ul className="exp-bullets">
                  {item.bullets.map((point) => (
                    <li key={point}>
                      <span
                        style={{
                          width: 20,
                          height: 20,
                          borderRadius: 6,
                          background: "rgba(59, 130, 246, 0.12)",
                          border: "1px solid rgba(59, 130, 246, 0.3)",
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                          flexShrink: 0,
                          marginTop: 3,
                        }}
                      >
                        <ChevronRight size={12} color="#60a5fa" />
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="tech-stack-row">
                  {item.stack.map((tech) => (
                    <span key={tech} className="tech-tag">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </SpotlightCard>
            </div>
          </motion.div>
        ))}
        </div>

        {/* Education */}
        <div className="edu-grid">
          {EDUCATION.map((edu, idx) => (
            <motion.div
              key={edu.degree}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
            >
              <SpotlightCard
                accent={idx === 0 ? "rgba(34, 211, 238, 0.14)" : "rgba(167, 139, 250, 0.14)"}
                style={{ height: "100%" }}
              >
                <div style={{ padding: 26, display: "flex", gap: 16, alignItems: "flex-start" }}>
                  <div
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: 12,
                      background: idx === 0 ? "rgba(34, 211, 238, 0.12)" : "rgba(167, 139, 250, 0.12)",
                      border: `1px solid ${idx === 0 ? "rgba(34, 211, 238, 0.3)" : "rgba(167, 139, 250, 0.3)"}`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    {idx === 0 ? (
                      <GraduationCap size={20} color="#22d3ee" />
                    ) : (
                      <Award size={20} color="#a78bfa" />
                    )}
                  </div>

                  <div style={{ flex: 1 }}>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        flexWrap: "wrap",
                        gap: 8,
                        marginBottom: 6,
                      }}
                    >
                      <span
                        style={{
                          fontFamily: "var(--font-mono)",
                          fontSize: 11,
                          color: idx === 0 ? "#22d3ee" : "#a78bfa",
                          fontWeight: 600,
                        }}
                      >
                        {edu.metric}
                      </span>
                      <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "#64748b" }}>
                        {edu.period}
                      </span>
                    </div>
                    <h3 style={{ fontSize: 16.5, fontWeight: 700, marginBottom: 4 }}>{edu.degree}</h3>
                    <p style={{ fontSize: 13.5, color: "#94a3b8", marginBottom: 8 }}>{edu.institution}</p>
                    <p style={{ fontSize: 12.5, color: "#64748b", lineHeight: 1.55 }}>{edu.highlight}</p>
                  </div>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
