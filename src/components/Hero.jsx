import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Copy,
  Check,
  MapPin,
  GraduationCap,
  Code2,
  Cpu,
  Mic,
  Terminal,
  Award,
  Sparkles,
  CheckCircle2,
} from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import SpotlightCard from "./SpotlightCard";
import { METRICS, PROFILE, SOCIAL_LINKS } from "../data/portfolio";

const PIPELINE_STAGES = [
  { step: "01", name: "Query Synthesis", tech: "FastAPI + Schema", detail: "Parses role requirements into structured search criteria" },
  { step: "02", name: "Autonomous Sourcing", tech: "Celery Workers", detail: "Multi-source async candidate discovery & normalization" },
  { step: "03", name: "Semantic Indexing", tech: "Gemini Embeddings", detail: "Dense vector representation stored in PostgreSQL" },
  { step: "04", name: "Hybrid Retrieval", tech: "Vector + SQL", detail: "Combines cosine similarity with hard skill constraints" },
  { step: "05", name: "LLM Evaluation", tech: "Groq Inference", detail: "Rubric-based scoring & fit justification per candidate" },
  { step: "06", name: "Brief Generation", tech: "Ranked Shortlist", detail: "Outputs structured executive candidate briefs" },
];

const SOCIAL_ICON_MAP = {
  github: FaGithub,
  linkedin: FaLinkedin,
  huggingface: Mic,
  leetcode: Code2,
  gfg: Cpu,
};

export default function Hero({ onCopy }) {
  const [roleIdx, setRoleIdx] = useState(0);
  const [activeTab, setActiveTab] = useState("profile");
  const [activeStage, setActiveStage] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    const id = setInterval(() => {
      setRoleIdx((prev) => (prev + 1) % PROFILE.roles.length);
    }, 3200);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (activeTab !== "pipeline") return;
    const id = setInterval(() => {
      setActiveStage((prev) => (prev + 1) % PIPELINE_STAGES.length);
    }, 2200);
    return () => clearInterval(id);
  }, [activeTab]);

  const handleCopyEmail = () => {
    onCopy(PROFILE.email, "Email copied to clipboard");
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2200);
  };

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 84, behavior: "smooth" });
  };

  return (
    <section id="home" className="hero-section">
      <div className="container">
        <div className="hero-grid">
          {/* Left editorial column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="status-pill">
              <span className="status-dot" />
              <span>{PROFILE.availability}</span>
            </div>

            <h1 className="hero-title">
              Shaikh{" "}
              <span className="gradient-text">Anis</span>
              <span style={{ color: "var(--accent-blue)" }}>.</span>
            </h1>

            <div className="hero-role-row">
              <Terminal size={15} color="#3b82f6" />
              <AnimatePresence mode="wait">
                <motion.span
                  key={PROFILE.roles[roleIdx]}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.28 }}
                >
                  {PROFILE.roles[roleIdx]}
                </motion.span>
              </AnimatePresence>
            </div>

            <p className="hero-bio">{PROFILE.bio}</p>

            <div className="hero-meta-row">
              <span className="hero-meta-item">
                <MapPin size={14} color="#64748b" />
                {PROFILE.location}
              </span>
              <span className="hero-meta-item">
                <GraduationCap size={14} color="#64748b" />
                {PROFILE.degreeShort}
              </span>
              <span className="hero-meta-item">
                <Award size={14} color="#34d399" />
                CCDP & CCDF Certified · NPTEL Topper
              </span>
            </div>

            <div className="hero-cta-row">
              <button
                type="button"
                onClick={() => scrollToSection("projects")}
                className="btn btn-primary hero-cta-primary"
              >
                Explore Work
                <ArrowRight size={15} />
              </button>

              <button type="button" onClick={handleCopyEmail} className="btn btn-secondary">
                {copiedEmail ? <Check size={15} color="#34d399" /> : <Copy size={15} />}
                {copiedEmail ? "Copied" : "Copy Email"}
              </button>

              <button
                type="button"
                onClick={() => scrollToSection("contact")}
                className="btn btn-secondary"
              >
                Get in Touch
              </button>
            </div>

            <div className="hero-social-dock" aria-label="Developer profiles">
              {SOCIAL_LINKS.map((item) => {
                const Icon = SOCIAL_ICON_MAP[item.id];
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className="social-chip"
                    title={`${item.label} (${item.handle})`}
                  >
                    <Icon size={13} color={item.accent} />
                    <span>{item.label}</span>
                  </a>
                );
              })}
            </div>
          </motion.div>

          {/* Right interactive engineering console */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          >
            <SpotlightCard className="console-card luminous" accent="rgba(34, 211, 238, 0.16)" tilt={5.5}>
              <div className="console-header">
                <div className="console-dots" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </div>

                <div className="console-tabs" role="tablist" aria-label="Engineer console views">
                  {[
                    { id: "profile", label: "profile.ts" },
                    { id: "pipeline", label: "agent.flow" },
                    { id: "benchmarks", label: "metrics" },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={activeTab === tab.id}
                      className={`console-tab ${activeTab === tab.id ? "active" : ""}`}
                      onClick={() => setActiveTab(tab.id)}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="console-body" role="tabpanel">
                <AnimatePresence mode="wait">
                  {activeTab === "profile" && (
                    <motion.div
                      key="profile"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.2 }}
                      style={{ display: "flex", flexDirection: "column", gap: 18 }}
                    >
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                          <div
                            style={{
                              width: 44,
                              height: 44,
                              borderRadius: 12,
                              background: "linear-gradient(135deg, #2563eb, #06b6d4)",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              fontFamily: "var(--font-mono)",
                              fontWeight: 700,
                              fontSize: 15,
                              color: "#fff",
                            }}
                          >
                            SA
                          </div>
                          <div>
                            <div style={{ fontWeight: 700, fontSize: 15, fontFamily: "var(--font-display)" }}>
                              Shaikh Anis
                            </div>
                            <div style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "#64748b" }}>
                              TCS · System Engineer (Junior FDE)
                            </div>
                          </div>
                        </div>
                        <span
                          style={{
                            fontFamily: "var(--font-mono)",
                            fontSize: 10.5,
                            color: "#34d399",
                            background: "rgba(16, 185, 129, 0.1)",
                            border: "1px solid rgba(16, 185, 129, 0.25)",
                            padding: "4px 9px",
                            borderRadius: 999,
                          }}
                        >
                          CCDP · CCDF
                        </span>
                      </div>

                      <div className="telemetry-kv">
                        <span className="telemetry-k">current_role</span>
                        <span className="telemetry-v">
                          <strong>System Engineer (Junior FDE)</strong> · TCS
                        </span>
                        <span className="telemetry-k">certified</span>
                        <span className="telemetry-v">Claude Certified Dev Pro (CCDP) &amp; Foundations (CCDF)</span>
                        <span className="telemetry-k">core_stack</span>
                        <span className="telemetry-v">React · FastAPI · LangGraph · Spring Boot</span>
                        <span className="telemetry-k">prior_exp</span>
                        <span className="telemetry-v">Genworx.ai (Aug 2025 – Feb 2026)</span>
                        <span className="telemetry-k">education</span>
                        <span className="telemetry-v">B.E. CSE · SKCT · 8.6 CGPA</span>
                        <span className="telemetry-k">location</span>
                        <span className="telemetry-v">Chennai, India · IST (UTC+5:30)</span>
                      </div>

                      <div
                        style={{
                          paddingTop: 14,
                          borderTop: "1px solid rgba(255,255,255,0.06)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          fontFamily: "var(--font-mono)",
                          fontSize: 11,
                          color: "#64748b",
                        }}
                      >
                        <span style={{ display: "inline-flex", alignItems: "center", gap: 6, color: "#94a3b8" }}>
                          <Sparkles size={12} color="#22d3ee" /> Press Ctrl+K for Command Menu
                        </span>
                        <span>v2.0</span>
                      </div>
                    </motion.div>
                  )}

                  {activeTab === "pipeline" && (
                    <motion.div
                      key="pipeline"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.2 }}
                      style={{ display: "flex", flexDirection: "column", gap: 14 }}
                    >
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "#22d3ee" }}>
                          INTELLIHIRE · 6-PASS AGENT GRAPH
                        </span>
                        <span style={{ fontFamily: "var(--font-mono)", fontSize: 10.5, color: "#64748b" }}>
                          Click any stage
                        </span>
                      </div>

                      <div className="console-pipeline-grid">
                        {PIPELINE_STAGES.map((stage, idx) => {
                          const isCurrent = activeStage === idx;
                          return (
                            <button
                              key={stage.step}
                              type="button"
                              onClick={() => setActiveStage(idx)}
                              style={{
                                textAlign: "left",
                                padding: "10px 11px",
                                borderRadius: 10,
                                cursor: "pointer",
                                background: isCurrent
                                  ? "rgba(59, 130, 246, 0.16)"
                                  : "rgba(255, 255, 255, 0.025)",
                                border: `1px solid ${
                                  isCurrent ? "rgba(59, 130, 246, 0.45)" : "rgba(255, 255, 255, 0.07)"
                                }`,
                                transition: "all 0.2s ease",
                              }}
                            >
                              <div
                                style={{
                                  display: "flex",
                                  alignItems: "center",
                                  justifyContent: "space-between",
                                  marginBottom: 3,
                                }}
                              >
                                <span
                                  style={{
                                    fontFamily: "var(--font-mono)",
                                    fontSize: 10,
                                    color: isCurrent ? "#22d3ee" : "#64748b",
                                  }}
                                >
                                  PASS {stage.step}
                                </span>
                                {isCurrent && <CheckCircle2 size={12} color="#34d399" />}
                              </div>
                              <div style={{ fontSize: 12.5, fontWeight: 600, color: "#f8fafc" }}>
                                {stage.name}
                              </div>
                              <div style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "#94a3b8" }}>
                                {stage.tech}
                              </div>
                            </button>
                          );
                        })}
                      </div>

                      <div
                        style={{
                          padding: "11px 13px",
                          borderRadius: 10,
                          background: "rgba(5, 8, 15, 0.7)",
                          border: "1px solid rgba(255,255,255,0.07)",
                          fontFamily: "var(--font-mono)",
                          fontSize: 11.5,
                          color: "#cbd5e1",
                        }}
                      >
                        <span style={{ color: "#22d3ee" }}>[{PIPELINE_STAGES[activeStage].step}]</span>{" "}
                        {PIPELINE_STAGES[activeStage].detail}
                      </div>
                    </motion.div>
                  )}

                  {activeTab === "benchmarks" && (
                    <motion.div
                      key="benchmarks"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.2 }}
                      style={{ display: "flex", flexDirection: "column", gap: 16 }}
                    >
                      <div style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "#22d3ee" }}>
                        VERIFIED ENGINEERING BENCHMARKS
                      </div>

                      {[
                        {
                          label: "Whisper Medium Hindi STT — WER Reduction",
                          value: "0.41 → 0.22 (-47.1%)",
                          pct: 84,
                          color: "#a78bfa",
                        },
                        {
                          label: "Whisper Medium Hindi STT — CER Reduction",
                          value: "-69.4% Error Drop",
                          pct: 91,
                          color: "#22d3ee",
                        },
                        {
                          label: "Algorithmic Problem Solving (LeetCode + GFG)",
                          value: "500+ Problems Solved",
                          pct: 88,
                          color: "#3b82f6",
                        },
                        {
                          label: "B.E. CSE Academic Standing (SKCT)",
                          value: "8.6 / 10.0 CGPA",
                          pct: 86,
                          color: "#34d399",
                        },
                      ].map((row) => (
                        <div key={row.label}>
                          <div
                            style={{
                              display: "flex",
                              justifyContent: "space-between",
                              fontSize: 12,
                              marginBottom: 6,
                              gap: 10,
                            }}
                          >
                            <span style={{ color: "#cbd5e1" }}>{row.label}</span>
                            <span
                              style={{
                                fontFamily: "var(--font-mono)",
                                color: row.color,
                                fontWeight: 600,
                                whiteSpace: "nowrap",
                              }}
                            >
                              {row.value}
                            </span>
                          </div>
                          <div
                            style={{
                              height: 6,
                              borderRadius: 999,
                              background: "rgba(255,255,255,0.06)",
                              overflow: "hidden",
                            }}
                          >
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${row.pct}%` }}
                              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                              style={{
                                height: "100%",
                                borderRadius: 999,
                                background: `linear-gradient(90deg, ${row.color}, rgba(255,255,255,0.85))`,
                              }}
                            />
                          </div>
                        </div>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </SpotlightCard>
          </motion.div>
        </div>

        {/* High-signal metrics strip */}
        <motion.div
          className="mini-metrics-strip"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
        >
          {METRICS.map((item) => (
            <SpotlightCard key={item.label} className="metric-tile" tilt={8.5}>
              <div className="metric-value gradient-text">{item.value}</div>
              <div className="metric-label">{item.label}</div>
              <div className="metric-detail">{item.detail}</div>
            </SpotlightCard>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
