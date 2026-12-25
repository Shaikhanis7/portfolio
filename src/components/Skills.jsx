import { motion } from "framer-motion";
import {
  Bot,
  Code2,
  Server,
  Globe,
  Database,
  Cloud,
  Award,
} from "lucide-react";
import SpotlightCard from "./SpotlightCard";
import { CERTIFICATIONS, SKILL_GROUPS } from "../data/portfolio";

const SKILL_ICONS = {
  "01": Bot,
  "02": Code2,
  "03": Server,
  "04": Globe,
  "05": Database,
  "06": Cloud,
};

export default function Skills() {
  return (
    <section id="skills" className="section-block">
      <div className="section-divider" style={{ marginBottom: "clamp(56px, 7vw, 84px)" }} />
      <div className="container">
        <div className="section-header">
          <div className="eyebrow">
            <span className="eyebrow-dot" />
            Technical Stack
          </div>
          <h2 className="section-title">
            Tools & <span className="gradient-text">Engineering Capabilities</span>
          </h2>
          <p className="section-subtitle">
            Full-spectrum stack spanning frontend interfaces, distributed backend APIs, autonomous AI agents, and speech/NLP fine-tuning.
          </p>
        </div>

        <div className="skills-grid">
          {SKILL_GROUPS.map((group, idx) => {
            const Icon = SKILL_ICONS[group.code] || Code2;
            return (
              <motion.div
                key={group.category}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.42, delay: idx * 0.05 }}
              >
                <SpotlightCard accent={`${group.accent}22`} tilt={7.5} style={{ height: "100%" }}>
                  <div className="skill-card-body">
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                      }}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                        <div
                          style={{
                            width: 38,
                            height: 38,
                            borderRadius: 10,
                            background: `${group.accent}18`,
                            border: `1px solid ${group.accent}38`,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          <Icon size={18} color={group.accent} />
                        </div>
                        <h3 style={{ fontSize: 15.5, fontWeight: 700 }}>{group.category}</h3>
                      </div>
                      <span
                        style={{
                          fontFamily: "var(--font-mono)",
                          fontSize: 11,
                          color: "#64748b",
                        }}
                      >
                        {group.code}
                      </span>
                    </div>

                    <div style={{ display: "flex", flexWrap: "wrap", gap: 7 }}>
                      {group.items.map((item) => (
                        <span key={item} className="tech-tag">
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>

        {/* Certifications & Recognition */}
        <div style={{ marginTop: 42 }}>
          <div
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: 11,
              textTransform: "uppercase",
              letterSpacing: "0.14em",
              color: "#64748b",
              marginBottom: 14,
            }}
          >
            Certifications & Published Artifacts
          </div>
          <div className="certs-grid">
            {CERTIFICATIONS.map((cert) => (
              <div key={cert.title} className="cert-card">
                <Award size={16} color={cert.accent} style={{ marginTop: 2, flexShrink: 0 }} />
                <div>
                  <div style={{ fontSize: 13.5, fontWeight: 600, color: "#f8fafc", lineHeight: 1.3 }}>
                    {cert.title}
                  </div>
                  <div style={{ fontSize: 12, color: "#94a3b8", marginTop: 3 }}>{cert.issuer}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
