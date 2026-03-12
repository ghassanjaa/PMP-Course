import React, { useMemo } from "react";
import { MODULES, ACHIEVEMENTS } from "../data/modules";

const LEVELS = [
  { level: 1, title: "PM Novice", minXP: 0, icon: "🌱" },
  { level: 2, title: "PM Apprentice", minXP: 100, icon: "📐" },
  { level: 3, title: "PM Practitioner", minXP: 300, icon: "📊" },
  { level: 4, title: "PM Professional", minXP: 600, icon: "🎯" },
  { level: 5, title: "PM Expert", minXP: 1000, icon: "🏆" },
  { level: 6, title: "PM Master", minXP: 1500, icon: "👑" },
  { level: 7, title: "PMP Champion", minXP: 2500, icon: "🌟" },
];

function getLevel(xp) {
  let cur = LEVELS[0];
  for (const l of LEVELS) { if (xp >= l.minXP) cur = l; else break; }
  const nextLevel = LEVELS[LEVELS.indexOf(cur) + 1];
  return { ...cur, nextLevel, progress: nextLevel ? Math.round(((xp - cur.minXP) / (nextLevel.minXP - cur.minXP)) * 100) : 100 };
}

// Extended achievements list
const ALL_ACHIEVEMENTS = [
  ...ACHIEVEMENTS,
  { id: "streak_3", icon: "🔥", title: "3-DAY STREAK", desc: "Study 3 days in a row" },
  { id: "streak_14", icon: "💎", title: "2-WEEK STREAK", desc: "14-day study streak" },
  { id: "streak_30", icon: "💪", title: "MONTHLY GRIND", desc: "30-day study streak" },
  { id: "first_quiz", icon: "🎮", title: "QUIZ STARTER", desc: "Complete your first quiz" },
  { id: "perfect_quiz", icon: "💯", title: "PERFECT SCORE", desc: "100% on a quiz" },
  { id: "flashcard_deck", icon: "🃏", title: "FLASHCARD MASTER", desc: "Review all 34 flashcards" },
  { id: "formula_calc", icon: "🧮", title: "CALCULATOR PRO", desc: "Use the formula calculator" },
  { id: "glossary_reader", icon: "📖", title: "GLOSSARY GURU", desc: "View 20+ glossary terms" },
  { id: "pomodoro_5", icon: "🍅", title: "POMODORO FIVE", desc: "Complete 5 Pomodoro sessions" },
  { id: "daily_challenge", icon: "📅", title: "DAILY CHALLENGER", desc: "Complete 7 daily challenges" },
  { id: "100h", icon: "⏱️", title: "100 HOURS", desc: "Log 100 hours of study time" },
  { id: "sr_init", icon: "🔁", title: "SPACED REP STARTER", desc: "Initialize spaced repetition deck" },
];

export default function GamificationPanel({ state, toggleAchievement, updateXP, incrementDailyChallenge }) {
  const xp = state.xp || 0;
  const levelData = getLevel(xp);

  const completedModules = MODULES.filter(m => state.modules[m.id]?.status === "completed").length;
  const earnedCount = Object.values(state.achievements || {}).filter(Boolean).length;

  // Daily Challenge
  const today = new Date().toISOString().split("T")[0];
  const todayChallenge = useMemo(() => {
    const challenges = [
      { q: "What does CPI stand for and what does CPI < 1 mean?", a: "Cost Performance Index. CPI < 1 means the project is OVER budget." },
      { q: "Name all 5 conflict resolution techniques in PMI order of preference.", a: "1. Collaborate/Problem Solve ⭐, 2. Compromise, 3. Smooth/Accommodate, 4. Force/Direct, 5. Withdraw/Avoid" },
      { q: "What is the PERT formula?", a: "(Optimistic + 4×Most Likely + Pessimistic) / 6" },
      { q: "What are the 4 Agile Manifesto values?", a: "Individuals & interactions, Working software, Customer collaboration, Responding to change — all OVER the right column" },
      { q: "What is the difference between fast-tracking and crashing?", a: "Fast-tracking: overlap sequential activities (increases risk, no extra cost). Crashing: add resources (increases cost, reduces risk)" },
      { q: "What is EMV (Expected Monetary Value)?", a: "Probability × Impact. Used in decision trees. Negative for threats, positive for opportunities." },
      { q: "Name Tuckman's 5 stages in order.", a: "Forming → Storming → Norming → Performing → Adjourning" },
    ];
    const dayNum = Math.floor(new Date(today) / 86400000);
    return challenges[dayNum % challenges.length];
  }, [today]);

  const [challengeRevealed, setChallengeRevealed] = React.useState(
    () => localStorage.getItem(`pmp-challenge-${today}`) === "done"
  );

  const revealChallenge = () => {
    localStorage.setItem(`pmp-challenge-${today}`, "done");
    setChallengeRevealed(true);
    updateXP(15);
    incrementDailyChallenge?.();
  };

  return (
    <div className="panel">
      <h2>🎮 Gamification & Progress</h2>

      <div className="gamification-grid">
        {/* XP & Level Card */}
        <div className="xp-card">
          <div className="xp-level-icon">{levelData.icon}</div>
          <div className="xp-level-title">{levelData.title}</div>
          <div className="xp-level-num">Level {levelData.level}</div>
          <div className="xp-amount">{xp.toLocaleString()} XP</div>
          {levelData.nextLevel && (
            <>
              <div className="xp-progress-bar">
                <div className="xp-progress-fill" style={{ width: `${levelData.progress}%` }}></div>
              </div>
              <div className="xp-next">
                {levelData.nextLevel.minXP - xp} XP to {levelData.nextLevel.title} {levelData.nextLevel.icon}
              </div>
            </>
          )}
          <div className="xp-earn-guide">
            <h4>How to earn XP:</h4>
            <ul>
              <li>✅ Mark module complete: <strong>+50 XP</strong></li>
              <li>🧪 Correct quiz answer: <strong>+10 XP</strong></li>
              <li>📝 Complete mock exam: <strong>+50 XP</strong></li>
              <li>🃏 Flashcard "I know this": <strong>+5 XP</strong></li>
              <li>🔁 Spaced repetition review: <strong>+5 XP</strong></li>
              <li>📅 Daily challenge: <strong>+15 XP</strong></li>
            </ul>
          </div>
        </div>

        {/* Daily Challenge */}
        <div className="daily-challenge-card">
          <div className="dc-header">
            <span className="dc-badge">📅 Daily Challenge</span>
            <span className="dc-date">{today}</span>
          </div>
          <div className="dc-question">{todayChallenge.q}</div>
          {!challengeRevealed ? (
            <button className="btn-primary" onClick={revealChallenge}>Reveal Answer (+15 XP)</button>
          ) : (
            <div className="dc-answer">
              <strong>Answer:</strong>
              <p>{todayChallenge.a}</p>
              <span className="dc-done">✅ Completed today!</span>
            </div>
          )}
        </div>

        {/* Stats summary */}
        <div className="gam-stats-card">
          <h3>📊 Your Stats</h3>
          <div className="gam-stat-rows">
            <div className="gam-stat-row">
              <span>Modules Completed</span>
              <strong>{completedModules} / 25</strong>
            </div>
            <div className="gam-stat-row">
              <span>Achievements Earned</span>
              <strong>{earnedCount} / {ALL_ACHIEVEMENTS.length}</strong>
            </div>
            <div className="gam-stat-row">
              <span>Total XP</span>
              <strong>{xp.toLocaleString()}</strong>
            </div>
            <div className="gam-stat-row">
              <span>Current Level</span>
              <strong>{levelData.icon} {levelData.title}</strong>
            </div>
          </div>
        </div>
      </div>

      {/* Achievements Gallery */}
      <div className="achievements-section">
        <h3>🏆 Achievements ({earnedCount}/{ALL_ACHIEVEMENTS.length} earned)</h3>
        <div className="achievements-grid">
          {ALL_ACHIEVEMENTS.map(a => {
            const earned = state.achievements?.[a.id];
            return (
              <div key={a.id} className={`achievement-card ${earned ? "earned" : "locked"}`} onClick={() => toggleAchievement(a.id)}>
                <div className="ach-icon">{earned ? a.icon : "🔒"}</div>
                <div className="ach-title">{a.title}</div>
                <div className="ach-desc">{a.desc}</div>
                {earned && <div className="ach-earned-badge">⭐ Earned!</div>}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
