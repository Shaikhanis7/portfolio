import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Copy,
  Check,
  Send,
  ArrowUpRight,
  Code2,
  Cpu,
  Mic,
} from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import SpotlightCard from "./SpotlightCard";
import { PROFILE, SOCIAL_LINKS } from "../data/portfolio";

const ICON_MAP = {
  github: FaGithub,
  linkedin: FaLinkedin,
  huggingface: Mic,
  leetcode: Code2,
  gfg: Cpu,
};

export default function Contact({ onCopy }) {
  const [copiedKey, setCopiedKey] = useState(null);
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  const handleCopy = (key, value, toastMsg) => {
    onCopy(value, toastMsg);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2200);
  };

  const { gmailUrl, mailtoUrl, formattedDraft } = useMemo(() => {
    const cleanSubject = subject.trim() || "Opportunity / Collaboration";
    const cleanBody =
      message.trim() || "Hi Shaikh Anis,\n\nI came across your portfolio and would love to connect.";
    const encSub = encodeURIComponent(cleanSubject);
    const encBody = encodeURIComponent(cleanBody);

    return {
      gmailUrl: `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
        PROFILE.email
      )}&su=${encSub}&body=${encBody}`,
      mailtoUrl: `mailto:${PROFILE.email}?subject=${encSub}&body=${encBody}`,
      formattedDraft: `To: ${PROFILE.email}\nSubject: ${cleanSubject}\n\n${cleanBody}`,
    };
  }, [subject, message]);

  const handleOpenGmail = (e) => {
    e.preventDefault();
    window.open(gmailUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <section id="contact" className="section-block">
      <div className="section-divider" style={{ marginBottom: "clamp(56px, 7vw, 84px)" }} />
      <div className="container">
        <div className="contact-grid">
          {/* Left details */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
          >
            <div className="eyebrow" style={{ marginBottom: 12 }}>
              <span className="eyebrow-dot" />
              Get In Touch
            </div>
            <h2 className="section-title" style={{ marginBottom: 16 }}>
              Let&apos;s Build Something{" "}
              <span className="gradient-text">Exceptional</span>
            </h2>
            <p className="section-subtitle">
              Open to technical collaborations, AI engineering discussions, and freelance architecture work. Based in Chennai, India — collaborating globally.
            </p>

            <div className="contact-channels">
              <div className="channel-row">
                <div
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: 10,
                    background: "rgba(59, 130, 246, 0.14)",
                    border: "1px solid rgba(59, 130, 246, 0.3)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <Mail size={17} color="#60a5fa" />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "#64748b" }}>
                    EMAIL
                  </div>
                  <a
                    href={gmailUrl}
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      fontSize: 14,
                      fontWeight: 500,
                      color: "#f8fafc",
                      display: "block",
                      overflowWrap: "anywhere",
                    }}
                  >
                    {PROFILE.email}
                  </a>
                </div>
                <button
                  type="button"
                  className="btn btn-ghost"
                  onClick={() => handleCopy("email", PROFILE.email, "Email copied to clipboard")}
                  aria-label="Copy email address"
                >
                  {copiedKey === "email" ? <Check size={15} color="#34d399" /> : <Copy size={15} />}
                </button>
              </div>

              <div className="channel-row">
                <div
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: 10,
                    background: "rgba(34, 211, 238, 0.14)",
                    border: "1px solid rgba(34, 211, 238, 0.3)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <Phone size={17} color="#22d3ee" />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "#64748b" }}>
                    PHONE
                  </div>
                  <a href={PROFILE.phoneHref} style={{ fontSize: 14, fontWeight: 500, color: "#f8fafc" }}>
                    {PROFILE.phone}
                  </a>
                </div>
                <button
                  type="button"
                  className="btn btn-ghost"
                  onClick={() => handleCopy("phone", PROFILE.phone, "Phone number copied")}
                  aria-label="Copy phone number"
                >
                  {copiedKey === "phone" ? <Check size={15} color="#34d399" /> : <Copy size={15} />}
                </button>
              </div>

              <div className="channel-row">
                <div
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: 10,
                    background: "rgba(52, 211, 153, 0.14)",
                    border: "1px solid rgba(52, 211, 153, 0.3)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <MapPin size={17} color="#34d399" />
                </div>
                <div>
                  <div style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "#64748b" }}>
                    LOCATION & TIMEZONE
                  </div>
                  <div style={{ fontSize: 14, fontWeight: 500, color: "#f8fafc" }}>
                    {PROFILE.location} · {PROFILE.timezone}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Quick Connect Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: 0.08 }}
          >
            <SpotlightCard accent="rgba(59, 130, 246, 0.18)" tilt={4.5}>
              <div style={{ padding: "clamp(24px, 3.5vw, 34px)" }}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: 10,
                    marginBottom: 20,
                  }}
                >
                  <div>
                    <h3 style={{ fontSize: 19, fontWeight: 700, marginBottom: 2 }}>Quick Message</h3>
                    <p style={{ fontSize: 13, color: "#94a3b8" }}>
                      Compose directly in Gmail, your default mail app, or copy the draft.
                    </p>
                  </div>
                  <span
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: 10.5,
                      color: "#34d399",
                      background: "rgba(16, 185, 129, 0.1)",
                      border: "1px solid rgba(16, 185, 129, 0.25)",
                      padding: "4px 10px",
                      borderRadius: 999,
                      whiteSpace: "nowrap",
                    }}
                  >
                    Replies Fast
                  </span>
                </div>

                <form onSubmit={handleOpenGmail} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                  <div>
                    <label
                      htmlFor="contact-subject"
                      style={{
                        display: "block",
                        fontFamily: "var(--font-mono)",
                        fontSize: 11,
                        color: "#94a3b8",
                        marginBottom: 6,
                      }}
                    >
                      SUBJECT
                    </label>
                    <input
                      id="contact-subject"
                      className="contact-input"
                      type="text"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder="Full Stack / Agentic AI Role, Project Inquiry..."
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      style={{
                        display: "block",
                        fontFamily: "var(--font-mono)",
                        fontSize: 11,
                        color: "#94a3b8",
                        marginBottom: 6,
                      }}
                    >
                      MESSAGE
                    </label>
                    <textarea
                      id="contact-message"
                      className="contact-textarea"
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share a quick overview of your team, role, or project..."
                    />
                  </div>

                  <button type="submit" className="btn btn-primary" style={{ width: "100%", padding: "13px 20px" }}>
                    <Send size={15} />
                    Compose in Gmail
                    <ArrowUpRight size={14} />
                  </button>

                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                    <a
                      href={mailtoUrl}
                      className="btn btn-secondary"
                      style={{ fontSize: 13, padding: "10px 12px" }}
                    >
                      <Mail size={14} />
                      Mail App
                    </a>
                    <button
                      type="button"
                      className="btn btn-secondary"
                      style={{ fontSize: 13, padding: "10px 12px" }}
                      onClick={() => handleCopy("draft", formattedDraft, "Email & draft copied to clipboard")}
                    >
                      {copiedKey === "draft" ? <Check size={14} color="#34d399" /> : <Copy size={14} />}
                      {copiedKey === "draft" ? "Draft Copied" : "Copy Draft"}
                    </button>
                  </div>
                </form>

                <div
                  style={{
                    marginTop: 22,
                    paddingTop: 18,
                    borderTop: "1px solid rgba(255,255,255,0.07)",
                  }}
                >
                  <div
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: 10.5,
                      color: "#64748b",
                      textTransform: "uppercase",
                      letterSpacing: "0.1em",
                      marginBottom: 12,
                    }}
                  >
                    Connect Across Platforms
                  </div>
                  <div className="contact-socials-grid">
                    {SOCIAL_LINKS.map((item) => {
                      const Icon = ICON_MAP[item.id];
                      return (
                        <a
                          key={item.id}
                          href={item.href}
                          target="_blank"
                          rel="noreferrer"
                          className="social-chip"
                          style={{ justifyContent: "space-between", padding: "10px 12px" }}
                        >
                          <span style={{ display: "inline-flex", alignItems: "center", gap: 8, minWidth: 0 }}>
                            <Icon size={14} color={item.accent} style={{ flexShrink: 0 }} />
                            <span style={{ display: "flex", flexDirection: "column", minWidth: 0 }}>
                              <span style={{ color: "#f8fafc", fontWeight: 600, fontSize: 12.5, lineHeight: 1.2 }}>
                                {item.label}
                              </span>
                              <span
                                style={{
                                  fontFamily: "var(--font-mono)",
                                  fontSize: 10.5,
                                  color: "#64748b",
                                  overflow: "hidden",
                                  textOverflow: "ellipsis",
                                  whiteSpace: "nowrap",
                                }}
                              >
                                {item.handle}
                              </span>
                            </span>
                          </span>
                          <ArrowUpRight size={13} color="#64748b" style={{ flexShrink: 0 }} />
                        </a>
                      );
                    })}
                  </div>
                </div>
              </div>
            </SpotlightCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
