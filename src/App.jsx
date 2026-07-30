import { useState, useEffect } from "react";
import "./App.css";

// Launch date target — adjust as needed
const LAUNCH_DATE = new Date("2026-08-20T00:00:00");

// Custom logo: drop your file in the Vite `public/` folder (e.g. public/logo.svg)
// and set this path. Leave empty to fall back to the plain text wordmark.
const LOGO_SRC = ""; // e.g. "/logo.svg"

function getTimeLeft() {
  const diff = LAUNCH_DATE.getTime() - Date.now();
  const clamped = Math.max(diff, 0);

  return {
    days: Math.floor(clamped / (1000 * 60 * 60 * 24)),
    hours: Math.floor((clamped / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((clamped / (1000 * 60)) % 60),
    seconds: Math.floor((clamped / 1000) % 60),
  };
}

const FEATURES = [
  {
    glyph: "★",
    title: "Genuine Patient Reviews",
    copy: "Every review comes from a verified patient visit — no anonymous noise, no paid placements.",
  },
  {
    glyph: "◈",
    title: "Trusted Doctor Ratings",
    copy: "Ratings weighed by outcomes and real experiences, not popularity or ad spend.",
  },
  {
    glyph: "▲",
    title: "Better Healthcare Decisions",
    copy: "Clear, comparable data so you choose a doctor with confidence, not guesswork.",
  },
  {
    glyph: "◎",
    title: "Transparency & Trust",
    copy: "Open methodology and no hidden incentives — the whole point is honesty at scale.",
  },
];

function pad(n) {
  return String(n).padStart(2, "0");
}

export default function App() {
  const [timeLeft, setTimeLeft] = useState(getTimeLeft);

  useEffect(() => {
    const id = setInterval(() => {
      setTimeLeft(getTimeLeft());
    }, 1000);
    return () => clearInterval(id);
  }, []);

  const units = [
    { label: "Days", value: timeLeft.days },
    { label: "Hours", value: timeLeft.hours },
    { label: "Minutes", value: timeLeft.minutes },
    { label: "Seconds", value: timeLeft.seconds },
  ];

  return (
    <div className="page">
      {/* Ambient background layer */}
      <div className="bg" aria-hidden="true">
        <div className="blob blob-cyan" />
        <div className="blob blob-violet" />
        <div className="blob blob-gold" />
        <div className="grid-overlay" />
      </div>

      <main className="content">
        <section className="hero">
          <div className="brand fade-in">
            {/* {LOGO_SRC ? (
              <img src={LOGO_SRC} alt="DocRev logo" className="brand-logo" />
            ) : (
              <span className="brand-mark">DR</span>
            )} */}
            <span className="brand-name">DocRev</span>
          </div>

          <div className="badge fade-in delay-1">
            <span className="badge-dot" />
            🚀 Coming Soon
          </div>

          <h1 className="headline fade-in delay-2">
            Helping patients choose{" "}
            <span className="gradient-text">better doctors</span> through
            authentic patient reviews.
          </h1>

          <p className="subcopy fade-in delay-3">
            DocRev brings verified patient experiences and honest doctor
            ratings into one trusted place — so every healthcare decision is
            backed by real evidence, not guesswork.
          </p>

          <div className="cta-row fade-in delay-4">
            <button className="cta-button" type="button">
              <span>Launching Soon</span>
              <span className="cta-glow" aria-hidden="true" />
            </button>
          </div>

          <div className="countdown fade-in delay-5" role="timer" aria-live="polite">
            {units.map((u, idx) => (
              <div className="countdown-card" key={u.label}>
                <span className="countdown-value">{pad(u.value)}</span>
                <span className="countdown-label">{u.label}</span>
                {idx < units.length - 1 && <span className="countdown-sep">:</span>}
              </div>
            ))}
          </div>
        </section>

        <section className="why">
          <div className="why-heading fade-in">
            <span className="eyebrow">Why DocRev?</span>
            <h2>Built on evidence, not opinion</h2>
          </div>

          <div className="feature-grid">
            {FEATURES.map((f, i) => (
              <div className={`feature-card fade-in delay-${i + 1}`} key={f.title}>
                <div className="feature-glyph">{f.glyph}</div>
                <h3>{f.title}</h3>
                <p>{f.copy}</p>
                <span className="feature-border" aria-hidden="true" />
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="footer fade-in">
        <div className="footer-divider" />
        <p className="footer-copy">© 2026 DocRev. All Rights Reserved.</p>
        <p className="footer-tag">Building trust in healthcare, one review at a time.</p>
      </footer>
    </div>
  );
}
