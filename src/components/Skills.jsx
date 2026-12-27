import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import {
  Bot,
  Code2,
  Server,
  Globe,
  Database,
  Cloud,
  Award,
  ArrowUpRight,
  BadgeCheck,
} from "lucide-react";
import SpotlightCard from "./SpotlightCard";
import { CERTIFICATIONS, CREDLY_BADGES, SKILL_GROUPS } from "../data/portfolio";

const SKILL_ICONS = {
  "01": Bot,
  "02": Code2,
  "03": Server,
  "04": Globe,
  "05": Database,
  "06": Cloud,
};

export default function Skills() {
  const credlyRef = useRef(null);

  useEffect(() => {
    const container = credlyRef.current;
    if (!container) return;

    const labelIframes = () => {
      const shells = container.querySelectorAll("[data-credly-title]");
      shells.forEach((shell) => {
        const iframe = shell.querySelector("iframe");
        const label = shell.getAttribute("data-credly-title");
        if (iframe && label) {
          iframe.setAttribute("title", label);
        }
      });
    };

    const observer = new MutationObserver(labelIframes);
    observer.observe(container, { childList: true, subtree: true });

    const alreadyHydrated = container.querySelectorAll("iframe").length >= CREDLY_BADGES.length;
    let script = null;
    if (!alreadyHydrated) {
      const existing = document.querySelector('script[src*="cdn.credly.com/assets/utilities/embed.js"]');
      if (existing) existing.remove();
      script = document.createElement("script");
      script.src = "https://cdn.credly.com/assets/utilities/embed.js";
      script.async = true;
      script.onload = labelIframes;
      document.body.appendChild(script);
    } else {
      labelIframes();
    }

    return () => {
      observer.disconnect();
      script?.remove();
    };
  }, []);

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
                viewport={{ once: true, amount: "some" }}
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

        {/* Verified Credly Badges (CCDP & CCDF) */}
        <div style={{ marginTop: 48 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: 10,
              marginBottom: 8,
            }}
          >
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                fontFamily: "var(--font-mono)",
                fontSize: 11,
                textTransform: "uppercase",
                letterSpacing: "0.14em",
                color: "#22d3ee",
              }}
            >
              <BadgeCheck size={14} color="#34d399" />
              Verified Credly Certifications (CCDP & CCDF)
            </div>
            <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "#64748b" }}>
              Click any badge to verify live on Credly
            </span>
          </div>

          <div className="credly-showcase-grid" ref={credlyRef}>
            {CREDLY_BADGES.map((badge) => (
              <SpotlightCard
                key={badge.id}
                className="luminous"
                accent={`${badge.accent}24`}
                tilt={0}
                style={{ height: "100%" }}
              >
                <div className="credly-card-body">
                  <div
                    className="credly-embed-shell"
                    data-credly-title={`Credly Verified Badge: ${badge.title} (${badge.code})`}
                  >
                    <div
                      data-iframe-width="150"
                      data-iframe-height="270"
                      data-share-badge-id={badge.id}
                      data-share-badge-host="https://www.credly.com"
                    />
                  </div>

                  <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 10 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
                      <span
                        className="project-badge"
                        style={{
                          color: badge.accent,
                          background: `${badge.accent}1c`,
                          border: `1px solid ${badge.accent}44`,
                        }}
                      >
                        {badge.code} · {badge.level}
                      </span>
                    </div>

                    <h3 style={{ fontSize: 18, fontWeight: 700, lineHeight: 1.25 }}>
                      {badge.title}
                    </h3>

                    <p style={{ fontSize: 13, color: "#94a3b8", lineHeight: 1.6 }}>
                      {badge.summary}
                    </p>

                    <div style={{ marginTop: "auto", paddingTop: 6 }}>
                      <a
                        href={badge.verifyUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="project-link-btn"
                        style={{
                          background: `${badge.accent}20`,
                          border: `1px solid ${badge.accent}52`,
                          color: "#f8fafc",
                        }}
                      >
                        Verify on Credly
                        <ArrowUpRight size={14} />
                      </a>
                    </div>
                  </div>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </div>

        {/* Additional Credentials & Published Models */}
        <div style={{ marginTop: 30 }}>
          <div
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: 11,
              textTransform: "uppercase",
              letterSpacing: "0.14em",
              color: "#64748b",
              marginBottom: 12,
            }}
          >
            Additional Credentials & Published Artifacts
          </div>
          <div className="certs-grid">
            {CERTIFICATIONS.map((cert) =>
              cert.url ? (
                <a
                  key={cert.title}
                  href={cert.url}
                  target="_blank"
                  rel="noreferrer"
                  className="cert-card cert-card-link"
                >
                  <div style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
                    <Award size={16} color={cert.accent} style={{ marginTop: 2, flexShrink: 0 }} />
                    <div>
                      <div style={{ fontSize: 13.5, fontWeight: 600, color: "#f8fafc", lineHeight: 1.3 }}>
                        {cert.title}
                      </div>
                      <div style={{ fontSize: 12, color: "#94a3b8", marginTop: 3 }}>{cert.issuer}</div>
                    </div>
                  </div>
                  <ArrowUpRight size={15} color={cert.accent} style={{ flexShrink: 0, marginTop: 2 }} />
                </a>
              ) : (
                <div key={cert.title} className="cert-card">
                  <div style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
                    <Award size={16} color={cert.accent} style={{ marginTop: 2, flexShrink: 0 }} />
                    <div>
                      <div style={{ fontSize: 13.5, fontWeight: 600, color: "#f8fafc", lineHeight: 1.3 }}>
                        {cert.title}
                      </div>
                      <div style={{ fontSize: 12, color: "#94a3b8", marginTop: 3 }}>{cert.issuer}</div>
                    </div>
                  </div>
                </div>
              )
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
