import React, { useMemo } from "react";
import { MODULES, STAGES, EVM_FORMULAS, OTHER_FORMULAS, CONCEPTS, ACHIEVEMENTS } from "../data/modules";

function getPercentFromAssessment(entry) {
  if (!entry || !entry.totalQuestions) return 0;
  return Math.round(((entry.correctAnswers || 0) / entry.totalQuestions) * 100);
}

const BASE_READINESS_ITEMS = {
  knowledge: [
    { label: "Completed ALL 25 modules", check: s => MODULES.every(m => s.modules[m.id]?.status === "completed") },
    { label: "All Stage 1 self-ratings ≥ 4", check: s => MODULES.filter(m => m.stage === 1).every(m => (s.modules[m.id]?.rating || 0) >= 4) },
    { label: "All Stage 2 self-ratings ≥ 4", check: s => MODULES.filter(m => m.stage === 2).every(m => (s.modules[m.id]?.rating || 0) >= 4) },
    { label: "All Stage 3 self-ratings ≥ 4", check: s => MODULES.filter(m => m.stage === 3).every(m => (s.modules[m.id]?.rating || 0) >= 4) },
    { label: "All Stage 4 self-ratings ≥ 4", check: s => MODULES.filter(m => m.stage === 4).every(m => (s.modules[m.id]?.rating || 0) >= 4) },
  ],
  formulas: [
    { label: "ALL EVM formulas at ★★★", check: s => EVM_FORMULAS.every(f => (s.formulas.evm[f.key]?.confidence || 0) >= 3) },
    { label: "ALL other formulas at ★★★", check: s => OTHER_FORMULAS.every(f => (s.formulas.other[f.key]?.confidence || 0) >= 3) },
    { label: "ALL concepts mastered", check: s => CONCEPTS.every((_, i) => (s.concepts[i]?.confidence || 0) >= 3) },
  ],
  exams: [
    { label: "Scored ≥ 75% on People practice", check: s => { const e = s.examScores[0]; return e.total && (parseInt(e.total)/e.maxTotal) >= 0.75; } },
    { label: "Scored ≥ 75% on Process practice", check: s => { const e = s.examScores[1]; return e.total && (parseInt(e.total)/e.maxTotal) >= 0.75; } },
    { label: "Scored ≥ 75% on Business practice", check: s => { const e = s.examScores[2]; return e.total && (parseInt(e.total)/e.maxTotal) >= 0.75; } },
    { label: "Scored ≥ 75% on a full simulation", check: s => (s.practiceHistory || []).some(entry => entry.kind === "full-simulation" && getPercentFromAssessment(entry) >= 75) },
  ],
  mindset: [
    { label: "Comfortable with PMI-isms", key: "pmi_isms", check: s => s.readinessChecks?.pmi_isms },
    { label: "Agile AND predictive confident", key: "agile_predictive", check: s => s.readinessChecks?.agile_predictive },
    { label: "Ethics priority chain known", key: "ethics_priority", check: s => s.readinessChecks?.ethics_priority },
    { label: "Brain dump strategy practiced", key: "brain_dump", check: s => s.readinessChecks?.brain_dump },
  ],
};

export default function ReadinessPanel({ state, toggleAchievement, updateExamDay, updateReadinessCheck }) {
  const practiceHistory = state.practiceHistory || [];
  const timedAssessments = useMemo(() => practiceHistory.filter((entry) => entry.kind === "mini-mock" || entry.kind === "full-simulation"), [practiceHistory]);
  const recentAssessments = useMemo(() => practiceHistory.slice(-5), [practiceHistory]);
  const strongTimedAssessments = timedAssessments.filter((entry) => getPercentFromAssessment(entry) >= 75);
  const recentAverage = recentAssessments.length > 0
    ? Math.round(recentAssessments.reduce((sum, entry) => sum + getPercentFromAssessment(entry), 0) / recentAssessments.length)
    : 0;
  const allDomainsReady = ["people", "process", "business"].every((domain) => (state.domainMastery?.[domain] || 0) >= 7);

  const readinessItems = {
    ...BASE_READINESS_ITEMS,
    evidence: [
      { label: "Logged at least 5 scored assessments", check: () => practiceHistory.length >= 5 },
      { label: "Recorded 2 timed benchmarks at ≥ 75%", check: () => strongTimedAssessments.length >= 2 },
      { label: "Completed 1 full-length simulation", check: () => timedAssessments.some((entry) => entry.kind === "full-simulation") },
      { label: "All domain mastery scores are at least 7/10", check: () => allDomainsReady },
      { label: "Recent 5-assessment average is at least 75%", check: () => recentAssessments.length >= 3 && recentAverage >= 75 },
    ],
  };

  const allItems = [...readinessItems.evidence, ...readinessItems.knowledge, ...readinessItems.formulas, ...readinessItems.exams, ...readinessItems.mindset];
  const autoChecked = allItems.filter(item => item.check(state)).length;
  const totalItems = allItems.length;
  const readinessScore = Math.round((autoChecked / totalItems) * 100);

  const readinessLevel = readinessScore >= 95 ? { label: "FULLY PREPARED", color: "#22c55e", emoji: "🌟" }
    : readinessScore >= 80 ? { label: "READY", color: "#22c55e", emoji: "🟢" }
    : readinessScore >= 55 ? { label: "ALMOST READY", color: "#f59e0b", emoji: "🟡" }
    : readinessScore >= 30 ? { label: "GETTING THERE", color: "#f97316", emoji: "⚠️" }
    : { label: "NOT READY", color: "#ef4444", emoji: "❌" };

  const achievementCount = Object.values(state.achievements).filter(Boolean).length;

  return (
    <div className="panel">
      <h2>✅ Exam Readiness & Achievements</h2>

      <div className="readiness-meter">
        <div className="readiness-header">
          <h3>PMP Exam Readiness Meter</h3>
          <div className="readiness-level" style={{ color: readinessLevel.color }}>
            {readinessLevel.emoji} {readinessLevel.label}
          </div>
        </div>
        <div className="readiness-bar-container">
          <div className="readiness-bar" style={{ width: `${readinessScore}%`, background: readinessLevel.color }}></div>
        </div>
        <div className="readiness-score">{autoChecked}/{totalItems} items — {readinessScore}%</div>
      </div>

      <div className="readiness-evidence-grid">
        <div className="readiness-evidence-card">
          <span>Scored assessments</span>
          <strong>{practiceHistory.length}</strong>
        </div>
        <div className="readiness-evidence-card">
          <span>Timed benchmarks ≥ 75%</span>
          <strong>{strongTimedAssessments.length}</strong>
        </div>
        <div className="readiness-evidence-card">
          <span>Recent 5-assessment average</span>
          <strong>{recentAssessments.length > 0 ? `${recentAverage}%` : "—"}</strong>
        </div>
        <div className="readiness-evidence-card">
          <span>Domain floor</span>
          <strong>{allDomainsReady ? "All ≥ 7/10" : "Below target"}</strong>
        </div>
      </div>

      <div className="readiness-sections">
        {[
          { title: "🧪 Evidence Gate", items: readinessItems.evidence },
          { title: "📚 Knowledge Completion", items: readinessItems.knowledge },
          { title: "🧮 Formula & Concept Mastery", items: readinessItems.formulas },
          { title: "📝 Practice Exam Performance", items: readinessItems.exams },
          { title: "🧠 PMI Mindset & Strategy", items: readinessItems.mindset },
        ].map((section, si) => (
          <div key={si} className="readiness-section">
            <h4>{section.title}</h4>
            {section.items.map((item, ii) => {
              const checked = item.check(state);
              return (
                <div key={ii}
                  className={`readiness-item ${checked ? "checked" : ""} ${item.key ? "clickable" : ""}`}
                  onClick={item.key ? () => updateReadinessCheck(item.key) : undefined}
                  style={item.key ? { cursor: "pointer" } : {}}
                >
                  <span className="readiness-check">{checked ? "✅" : "☐"}</span>
                  <span>{item.label}</span>
                  {item.key && <span style={{ fontSize: '0.75em', color: 'var(--text-dim)', marginLeft: 'auto' }}>(click to toggle)</span>}
                </div>
              );
            })}
          </div>
        ))}
      </div>

      <p className="help-text">The readiness meter now includes an evidence gate. Completing content still matters, but the app will only call you ready when recent scored performance and domain mastery support it.</p>

      <h3>🏁 Exam Day Information</h3>
      <div className="exam-day-card">
        <div className="exam-day-grid">
          <div className="form-field">
            <label>Exam Date</label>
            <input type="date" value={state.examDay.date} onChange={e => updateExamDay({ date: e.target.value })} />
          </div>
          <div className="form-field">
            <label>Exam Time</label>
            <input type="time" value={state.examDay.time} onChange={e => updateExamDay({ time: e.target.value })} />
          </div>
          <div className="form-field">
            <label>Testing Center</label>
            <input type="text" value={state.examDay.center} placeholder="Pearson VUE / Online" onChange={e => updateExamDay({ center: e.target.value })} />
          </div>
          <div className="form-field">
            <label>PMI ID</label>
            <input type="text" value={state.examDay.pmiId} placeholder="Your PMI ID" onChange={e => updateExamDay({ pmiId: e.target.value })} />
          </div>
          <div className="form-field">
            <label>Confirmation #</label>
            <input type="text" value={state.examDay.confirmation} placeholder="Booking confirmation" onChange={e => updateExamDay({ confirmation: e.target.value })} />
          </div>
        </div>
        {state.examDay.date && (
          <div className="countdown">
            {(() => {
              const diff = Math.ceil((new Date(state.examDay.date) - new Date()) / (1000 * 60 * 60 * 24));
              if (diff > 0) return <span className="countdown-days">{diff} days until exam!</span>;
              if (diff === 0) return <span className="countdown-today">TODAY IS EXAM DAY! 🎉</span>;
              return <span className="countdown-past">Exam was {Math.abs(diff)} days ago</span>;
            })()}
          </div>
        )}
      </div>

      <div className="exam-reminder">
        <h4>📋 Exam Format Reminder</h4>
        <div className="reminder-grid">
          <div className="reminder-item"><strong>180</strong> scored questions</div>
          <div className="reminder-item"><strong>230</strong> minutes total</div>
          <div className="reminder-item"><strong>3</strong> sections of 60 Qs</div>
          <div className="reminder-item"><strong>2</strong> optional 10-min breaks</div>
          <div className="reminder-item">👥 People <strong>42%</strong></div>
          <div className="reminder-item">⚙️ Process <strong>50%</strong></div>
          <div className="reminder-item">🏢 Business <strong>8%</strong></div>
          <div className="reminder-item">⏱️ ~76 sec/question</div>
        </div>
      </div>

      <h3>🎖️ Achievement Badges ({achievementCount}/{ACHIEVEMENTS.length})</h3>
      <div className="achievements-grid">
        {ACHIEVEMENTS.map(a => {
          const unlocked = state.achievements[a.id];
          return (
            <div key={a.id}
              className={`achievement-card ${unlocked ? "unlocked" : "locked"}`}
              onClick={() => toggleAchievement(a.id)}
              title={unlocked ? "Click to lock" : "Click to unlock"}
            >
              <div className="achievement-icon">{unlocked ? a.icon : "🔒"}</div>
              <div className="achievement-title">{a.title}</div>
              <div className="achievement-desc">{a.desc}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
