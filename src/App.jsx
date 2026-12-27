import { useCallback, useEffect, useState } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import { CheckCircle2, ArrowUp } from "lucide-react";
import NeuralCanvas from "./components/NeuralCanvas";
import CursorAura from "./components/CursorAura";
import Navbar from "./components/Navbar";
import CommandPalette from "./components/CommandPalette";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { NAV_ITEMS } from "./data/portfolio";

const MARQUEE_ITEMS = [
  "TCS System Engineer (Junior FDE)",
  "CCDP · Claude Certified Developer Pro",
  "CCDF · Claude Certified Foundations",
  "LangGraph & Agentic AI",
  "Hybrid RAG Pipelines",
  "React & FastAPI",
  "Spring Boot & PostgreSQL",
  "Whisper Fine-Tuning · WER ↓ 47.1%",
  "Docker & Kubernetes",
  "500+ DSA Problems",
  "Chennai, India",
];

function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        height: 2,
        zIndex: 200,
        transformOrigin: "0%",
        scaleX,
        background: "linear-gradient(90deg, #3b82f6, #22d3ee, #a78bfa)",
      }}
    />
  );
}

function CapabilityMarquee() {
  return (
    <div className="marquee-band" aria-hidden="true">
      <div className="marquee-track">
        {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
          <span key={`${item}-${idx}`} className="marquee-item">
            <span className="marquee-sep" />
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function App() {
  const [activeSection, setActiveSection] = useState("home");
  const [cmdOpen, setCmdOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const [showTopBtn, setShowTopBtn] = useState(false);

  const handleCopy = useCallback((text, message) => {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    setToast(message);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 2400);
    return () => clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    const onScroll = () => setShowTopBtn(window.scrollY > 520);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Keyboard shortcut: Ctrl+K / Cmd+K
  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCmdOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  // Active section detection via IntersectionObserver
  useEffect(() => {
    const ids = NAV_ITEMS.map((item) => item.id);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-35% 0px -50% 0px", threshold: 0.05 }
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <ScrollProgressBar />
      <div className="ambient-grid" aria-hidden="true" />
      <div className="noise-overlay" aria-hidden="true" />
      <CursorAura />
      <NeuralCanvas />

      <div className="app-shell">
        <Navbar
          activeSection={activeSection}
          onOpenCommand={() => setCmdOpen(true)}
        />
        <main>
          <Hero onCopy={handleCopy} />
          <CapabilityMarquee />
          <Projects />
          <Experience />
          <Skills />
          <Contact onCopy={handleCopy} />
        </main>
        <Footer />
      </div>

      <CommandPalette
        open={cmdOpen}
        onClose={() => setCmdOpen(false)}
        onCopy={handleCopy}
      />

      <AnimatePresence>
        {showTopBtn && (
          <motion.button
            type="button"
            className="floating-top-btn"
            aria-label="Scroll to top"
            initial={{ opacity: 0, y: 12, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.9 }}
            transition={{ duration: 0.2 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            <ArrowUp size={17} />
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {toast && (
          <motion.div
            className="toast-banner"
            role="status"
            initial={{ opacity: 0, y: 16, x: "-50%", scale: 0.96 }}
            animate={{ opacity: 1, y: 0, x: "-50%", scale: 1 }}
            exit={{ opacity: 0, y: 12, x: "-50%", scale: 0.96 }}
            transition={{ duration: 0.2 }}
          >
            <CheckCircle2 size={15} color="#34d399" />
            <span>{toast}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
