import { ArrowUp } from "lucide-react";
import { PROFILE } from "../data/portfolio";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="footer-wrap">
      <div className="container footer-inner">
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <span className="brand-mark">{PROFILE.initials}</span>
          <div>
            <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 14 }}>
              {PROFILE.name}
            </div>
            <div style={{ fontSize: 12, color: "#64748b" }}>
              {PROFILE.headline} · {PROFILE.location}
            </div>
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 18, flexWrap: "wrap" }}>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: "#64748b" }}>
            © {new Date().getFullYear()} {PROFILE.name} · React & Three.js
          </span>
          <button
            type="button"
            onClick={scrollToTop}
            className="btn btn-secondary"
            style={{ padding: "7px 12px", fontSize: 12 }}
          >
            <ArrowUp size={13} />
            Top
          </button>
        </div>
      </div>
    </footer>
  );
}
