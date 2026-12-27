import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Command, Menu, X, ArrowUpRight, Search, ChevronRight } from "lucide-react";
import { NAV_ITEMS, PROFILE } from "../data/portfolio";

export default function Navbar({ activeSection, onOpenCommand }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 769px)");
    const onChange = (e) => {
      if (e.matches) setMobileOpen(false);
    };
    if (mq.matches) setMobileOpen(false);
    mq.addEventListener?.("change", onChange);
    return () => mq.removeEventListener?.("change", onChange);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  const scrollTo = (id) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - 82;
    window.scrollTo({ top, behavior: "smooth" });
  };

  return (
    <header className="navbar-wrap">
      <nav className={`navbar-inner ${scrolled ? "scrolled" : ""}`} aria-label="Primary">
        <button className="brand-btn" onClick={() => scrollTo("home")}>
          <span className="brand-mark">{PROFILE.initials}</span>
          <span>
            <span className="brand-name" style={{ display: "block" }}>
              {PROFILE.name}
            </span>
            <span className="brand-sub" style={{ display: "block" }}>
              Full Stack · AI
            </span>
          </span>
        </button>

        <div className="nav-links">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className={`nav-item-btn ${isActive ? "active" : ""}`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-pill"
                    className="nav-active-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                {item.label}
              </button>
            );
          })}
        </div>

        <div className="nav-actions">
          <button
            type="button"
            className="cmd-trigger"
            onClick={onOpenCommand}
            aria-label="Open command palette"
          >
            <Command size={13} />
            <span className="cmd-trigger-label">Quick Jump</span>
            <span className="kbd-badge">Ctrl K</span>
          </button>

          <button
            type="button"
            onClick={() => scrollTo("contact")}
            className="btn btn-primary nav-cta-sm"
          >
            Hire Me
            <ArrowUpRight size={14} />
          </button>
        </div>

        <div className="mobile-controls">
          <button
            type="button"
            className="mobile-icon-btn"
            onClick={() => {
              setMobileOpen(false);
              onOpenCommand();
            }}
            aria-label="Open quick jump command menu"
          >
            <Search size={17} />
          </button>

          <button
            type="button"
            className="mobile-icon-btn"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="mobile-drawer"
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2 }}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              {NAV_ITEMS.map((item, idx) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => scrollTo(item.id)}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      textAlign: "left",
                      padding: "13px 14px",
                      borderRadius: 12,
                      background: isActive ? "rgba(59, 130, 246, 0.14)" : "transparent",
                      border: `1px solid ${isActive ? "rgba(59, 130, 246, 0.32)" : "transparent"}`,
                      color: isActive ? "#f8fafc" : "#94a3b8",
                      fontWeight: isActive ? 600 : 500,
                      fontSize: 15,
                      cursor: "pointer",
                    }}
                  >
                    <span style={{ display: "inline-flex", alignItems: "center", gap: 12 }}>
                      <span
                        style={{
                          fontFamily: "var(--font-mono)",
                          fontSize: 11,
                          color: isActive ? "#22d3ee" : "#64748b",
                        }}
                      >
                        0{idx + 1}
                      </span>
                      <span>{item.label}</span>
                    </span>
                    <ChevronRight size={15} color={isActive ? "#60a5fa" : "#475569"} />
                  </button>
                );
              })}

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 8,
                  marginTop: 10,
                  paddingTop: 12,
                  borderTop: "1px solid rgba(255,255,255,0.08)",
                }}
              >
                <button
                  type="button"
                  className="btn btn-secondary"
                  style={{ padding: "10px 12px", fontSize: 13 }}
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenCommand();
                  }}
                >
                  <Command size={14} /> Quick Jump
                </button>
                <button
                  type="button"
                  onClick={() => scrollTo("contact")}
                  className="btn btn-primary"
                  style={{ padding: "10px 12px", fontSize: 13 }}
                >
                  Hire Me <ArrowUpRight size={14} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
