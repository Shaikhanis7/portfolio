import { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Compass,
  ExternalLink,
  Copy,
  Mail,
  Phone,
  CornerDownLeft,
  X,
} from "lucide-react";
import { CREDLY_BADGES, NAV_ITEMS, PROFILE, PROJECTS, SOCIAL_LINKS } from "../data/portfolio";

export default function CommandPalette({ open, onClose, onCopy }) {
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef(null);

  const actions = useMemo(() => {
    const navActions = NAV_ITEMS.map((item) => ({
      id: `nav-${item.id}`,
      group: "Navigation",
      label: `Go to ${item.label}`,
      hint: `#${item.id}`,
      icon: Compass,
      run: () => {
        const el = document.getElementById(item.id);
        if (el) {
          const top = el.getBoundingClientRect().top + window.scrollY - 84;
          window.scrollTo({ top, behavior: "smooth" });
        }
      },
    }));

    const projectActions = PROJECTS.map((proj) => ({
      id: `proj-${proj.id}`,
      group: "Projects",
      label: `${proj.title} — ${proj.subtitle}`,
      hint: proj.category,
      icon: ExternalLink,
      run: () => window.open(proj.links[0].href, "_blank", "noopener,noreferrer"),
    }));

    const quickActions = [
      {
        id: "copy-email",
        group: "Quick Actions",
        label: `Copy Email (${PROFILE.email})`,
        hint: "Clipboard",
        icon: Copy,
        run: () => onCopy(PROFILE.email, "Email copied to clipboard"),
      },
      {
        id: "copy-phone",
        group: "Quick Actions",
        label: `Copy Phone (${PROFILE.phone})`,
        hint: "Clipboard",
        icon: Phone,
        run: () => onCopy(PROFILE.phone, "Phone number copied"),
      },
      {
        id: "send-email",
        group: "Quick Actions",
        label: "Compose Email in Gmail",
        hint: "Gmail",
        icon: Mail,
        run: () => {
          window.open(
            `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(PROFILE.email)}`,
            "_blank",
            "noopener,noreferrer"
          );
        },
      },
    ];

    const certActions = CREDLY_BADGES.map((b) => ({
      id: `credly-${b.code}`,
      group: "Certifications",
      label: `Verify ${b.code} — ${b.title}`,
      hint: "Credly",
      icon: ExternalLink,
      run: () => window.open(b.verifyUrl, "_blank", "noopener,noreferrer"),
    }));

    const socialActions = SOCIAL_LINKS.map((s) => ({
      id: `social-${s.id}`,
      group: "Profiles",
      label: `Open ${s.label} (${s.handle})`,
      hint: "External",
      icon: ExternalLink,
      run: () => window.open(s.href, "_blank", "noopener,noreferrer"),
    }));

    return [...navActions, ...quickActions, ...certActions, ...projectActions, ...socialActions];
  }, [onCopy]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) ||
        a.group.toLowerCase().includes(q) ||
        a.hint.toLowerCase().includes(q)
    );
  }, [actions, query]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query, open]);

  useEffect(() => {
    if (!open) return;
    setQuery("");
    const timer = setTimeout(() => inputRef.current?.focus(), 40);
    return () => clearTimeout(timer);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === "Enter" && filtered[selectedIndex]) {
        e.preventDefault();
        filtered[selectedIndex].run();
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, filtered, selectedIndex, onClose]);

  const grouped = useMemo(() => {
    const map = new Map();
    filtered.forEach((item, flatIdx) => {
      if (!map.has(item.group)) map.set(item.group, []);
      map.get(item.group).push({ ...item, flatIdx });
    });
    return Array.from(map.entries());
  }, [filtered]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="cmd-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="cmd-dialog"
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            initial={{ opacity: 0, y: -12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.97 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="cmd-input-row">
              <Search size={16} color="#64748b" />
              <input
                ref={inputRef}
                className="cmd-input"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to a section, open a project, or copy contact..."
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close command palette"
                style={{
                  background: "none",
                  border: "none",
                  color: "#64748b",
                  cursor: "pointer",
                  display: "flex",
                }}
              >
                <X size={16} />
              </button>
            </div>

            <div className="cmd-list">
              {grouped.length === 0 ? (
                <div
                  style={{
                    padding: "28px 16px",
                    textAlign: "center",
                    color: "#64748b",
                    fontSize: 13,
                  }}
                >
                  No commands match &ldquo;{query}&rdquo;
                </div>
              ) : (
                grouped.map(([group, items]) => (
                  <div key={group} style={{ marginBottom: 6 }}>
                    <div className="cmd-group-label">{group}</div>
                    {items.map((item) => {
                      const Icon = item.icon;
                      const isSel = item.flatIdx === selectedIndex;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          className={`cmd-item ${isSel ? "selected" : ""}`}
                          onMouseEnter={() => setSelectedIndex(item.flatIdx)}
                          onClick={() => {
                            item.run();
                            onClose();
                          }}
                        >
                          <Icon size={15} color={isSel ? "#60a5fa" : "#64748b"} />
                          <span style={{ flex: 1 }}>{item.label}</span>
                          <span
                            style={{
                              fontFamily: "var(--font-mono)",
                              fontSize: 11,
                              color: "#64748b",
                            }}
                          >
                            {item.hint}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                ))
              )}
            </div>

            <div className="cmd-footer">
              <span>↑↓ Navigate · ↵ Select</span>
              <span style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
                <CornerDownLeft size={11} /> ESC to close
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
