import React, { useEffect, useRef, useState } from "react";

const FEATURES = [
  {
    icon: "📖",
    title: "25 Structured Lessons",
    desc: "Four progressive stages from absolute beginner to exam-ready, with rich markdown lessons, diagrams, and real-world examples.",
  },
  {
    icon: "🧪",
    title: "Adaptive Practice Engine",
    desc: "Flashcards, adaptive quizzes, PM Decision Lab, mini-mocks, and a full 180-question timed simulator with section breaks.",
  },
  {
    icon: "🛠️ ",
    title: "Wrong-Answer Recovery",
    desc: "Every missed question is tracked and prioritized. The recovery queue targets your weakest spots first so nothing slips through.",
  },
  {
    icon: "📊",
    title: "Analytics & Domain Mastery",
    desc: "Track People, Process, and Business domain scores over time. Trend charts show exactly where to focus next.",
  },
  {
    icon: "🧠",
    title: "Formula Mastery Center",
    desc: "Interactive EVM and PM formula trainer with confidence ratings, worked examples, and spaced practice toggles.",
  },
  {
    icon: "✅",
    title: "Evidence-Based Readiness Gate",
    desc: "A rigorous gate checks ≥5 assessments, timed benchmarks, full-simulation history, domain mastery, and recent averages.",
  },
  {
    icon: "🎮",
    title: "Gamification & Achievements",
    desc: "XP, streaks, badges, and challenges keep motivation high throughout your 60–90 day study journey.",
  },
  {
    icon: "🗓️",
    title: "Study Planner & Pomodoro",
    desc: "Build weekly study blocks, log sessions, track hours, and stay on pace with a built-in Pomodoro timer.",
  },
];

const STAGES = [
  { num: 1, color: "#22c55e", label: "Foundations", modules: "Modules 1–5", desc: "Projects, PM basics, life cycles, key roles, PMBOK & PMP intro." },
  { num: 2, color: "#6366f1", label: "Core Knowledge", modules: "Modules 6–15", desc: "Agile, Hybrid, Scope, Schedule, Cost, Risk, Quality, Communications." },
  { num: 3, color: "#f59e0b", label: "Advanced Topics", modules: "Modules 16–20", desc: "Stakeholders, Leadership, Procurement, EVM deep-dive, Predictive vs. Adaptive." },
  { num: 4, color: "#ef4444", label: "Exam Prep", modules: "Modules 21–25", desc: "Exam strategy, People & Process domain drills, Business Environment, Final Review." },
];

const STATS = [
  { value: "25", label: "Lessons" },
  { value: "180", label: "Exam Questions" },
  { value: "4", label: "Study Stages" },
  { value: "13+", label: "Study Tools" },
];

function Counter({ target }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true;
        const numeric = parseInt(target.replace(/\D/g, ""), 10);
        const suffix = target.replace(/[0-9]/g, "");
        let start = 0;
        const step = Math.ceil(numeric / 40);
        const interval = setInterval(() => {
          start += step;
          if (start >= numeric) { setCount(numeric + suffix); clearInterval(interval); }
          else setCount(start + suffix);
        }, 30);
      }
    }, { threshold: 0.3 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  return <span ref={ref}>{count || "0"}</span>;
}

export default function LandingPage({ onEnter }) {
  const heroRef = useRef(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="landing">
      {/* ── FLOATING NAV ── */}
      <nav className={`landing-nav ${scrolled ? "landing-nav-scrolled" : ""}`}>
        <div className="landing-nav-inner">
          <div className="landing-logo">📊 PMP Learning Hub</div>
          <div className="landing-nav-links">
            <a href="#features">Features</a>
            <a href="#stages">Curriculum</a>
            <a href="#stats">Stats</a>
            <button className="landing-cta-pill" onClick={onEnter}>Launch Dashboard →</button>
          </div>
        </div>
      </nav>

      {/* ── HERO ── */}
      <section className="landing-hero" ref={heroRef}>
        <div className="landing-hero-glow" />
        <div className="landing-hero-content">
          <div className="landing-badge">🎯 PMP Exam Preparation — Zero to Hero</div>
          <h1 className="landing-headline">
            Pass the PMP<br />
            <span className="landing-headline-accent">on your first attempt.</span>
          </h1>
          <p className="landing-sub">
            A complete, interactive study system — 25 structured lessons, adaptive quizzes,
            wrong-answer recovery, formula mastery, a 180Q full-length simulator, and an
            evidence-based readiness gate. Everything in one dashboard.
          </p>
          <div className="landing-hero-actions">
            <button className="landing-btn-primary" onClick={onEnter}>
              🚀 Start Learning Free
            </button>
            <a href="#features" className="landing-btn-ghost">Explore Features ↓</a>
          </div>
          <div className="landing-hero-badges">
            <span>✅ No account needed</span>
            <span>✅ Progress saved locally</span>
            <span>✅ 100% free</span>
          </div>
        </div>
        <div className="landing-hero-visual">
          <div className="landing-dashboard-preview">
            <div className="ldp-header">
              <div className="ldp-dot red" /><div className="ldp-dot yellow" /><div className="ldp-dot green" />
              <span>PMP Dashboard</span>
            </div>
            <div className="ldp-tabs">
              {["📈 Overview","📖 Learn","🧪 Practice","📊 Analytics","✅ Readiness"].map(t => (
                <div key={t} className={`ldp-tab ${t.startsWith("📖") ? "active" : ""}`}>{t}</div>
              ))}
            </div>
            <div className="ldp-body">
              <div className="ldp-progress-group">
                {[["People Domain","72%","#6366f1"],["Process Domain","58%","#8b5cf6"],["Business Env.","81%","#a78bfa"]].map(([label, pct, color]) => (
                  <div key={label} className="ldp-domain-row">
                    <span>{label}</span>
                    <div className="ldp-bar-track"><div className="ldp-bar-fill" style={{ width: pct, background: color }} /></div>
                    <span className="ldp-pct">{pct}</span>
                  </div>
                ))}
              </div>
              <div className="ldp-cards">
                <div className="ldp-card green">🔥 14-day streak</div>
                <div className="ldp-card purple">📚 18/25 done</div>
                <div className="ldp-card yellow">⚡ 2,480 XP</div>
              </div>
              <div className="ldp-quiz-peek">
                <div className="ldp-quiz-q">A stakeholder raises concerns after scope baseline was approved. What should you do first?</div>
                <div className="ldp-quiz-options">
                  <div className="ldp-quiz-opt">A. Escalate to sponsor</div>
                  <div className="ldp-quiz-opt selected">B. Evaluate the impact</div>
                  <div className="ldp-quiz-opt">C. Reject the change</div>
                  <div className="ldp-quiz-opt">D. Update the WBS</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── STATS ── */}
      <section className="landing-stats" id="stats">
        <div className="landing-container">
          <div className="landing-stats-grid">
            {STATS.map(({ value, label }) => (
              <div key={label} className="landing-stat-card">
                <div className="landing-stat-value"><Counter target={value} /></div>
                <div className="landing-stat-label">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section className="landing-features" id="features">
        <div className="landing-container">
          <div className="landing-section-header">
            <h2>Everything you need to pass</h2>
            <p>One dashboard. Thirteen study tools. Zero distractions.</p>
          </div>
          <div className="landing-features-grid">
            {FEATURES.map(({ icon, title, desc }) => (
              <div key={title} className="landing-feature-card">
                <div className="landing-feature-icon">{icon}</div>
                <h3>{title}</h3>
                <p>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CURRICULUM STAGES ── */}
      <section className="landing-stages" id="stages">
        <div className="landing-container">
          <div className="landing-section-header">
            <h2>A structured path from zero to PMP</h2>
            <p>Four stages, 25 modules, one clear finish line.</p>
          </div>
          <div className="landing-stages-list">
            {STAGES.map(({ num, color, label, modules, desc }) => (
              <div key={num} className="landing-stage-row">
                <div className="landing-stage-num" style={{ background: color }}>Stage {num}</div>
                <div className="landing-stage-info">
                  <div className="landing-stage-title">{label} <span className="landing-stage-mods">{modules}</span></div>
                  <div className="landing-stage-desc">{desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="landing-how">
        <div className="landing-container">
          <div className="landing-section-header">
            <h2>How it works</h2>
            <p>Study smarter, not just longer.</p>
          </div>
          <div className="landing-steps">
            {[
              { step: "01", title: "Read & Learn", desc: "Work through each lesson at your own pace. The sidebar tracks reading progress, checklist, notes, and confidence ratings." },
              { step: "02", title: "Practice & Drill", desc: "Take lesson mini-quizzes, domain drills, flashcards, and PM Decision scenarios after each module." },
              { step: "03", title: "Fix Your Weak Spots", desc: "The wrong-answer recovery queue automatically surfaces your hardest questions until you master them." },
              { step: "04", title: "Simulate & Certify", desc: "Pass the evidence-based readiness gate — then sit for the real PMP with full confidence." },
            ].map(({ step, title, desc }) => (
              <div key={step} className="landing-step">
                <div className="landing-step-num">{step}</div>
                <h3>{title}</h3>
                <p>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section className="landing-cta-section">
        <div className="landing-container">
          <div className="landing-cta-box">
            <h2>Ready to start?</h2>
            <p>Your PMP journey begins today. No sign-up. No cost. Just open the dashboard and start Module 1.</p>
            <button className="landing-btn-primary landing-btn-large" onClick={onEnter}>
              🚀 Open the Dashboard
            </button>
            <p className="landing-cta-note">Progress is automatically saved in your browser.</p>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="landing-footer">
        <div className="landing-container">
          <div className="landing-footer-inner">
            <span>📊 PMP Learning Hub</span>
            <span>Built for PMP candidates — study free, pass fast.</span>
            <button className="landing-footer-link" onClick={onEnter}>Enter Dashboard →</button>
          </div>
        </div>
      </footer>
    </div>
  );
}
