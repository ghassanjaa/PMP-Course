import React from "react";
import { MODULES, STAGES } from "../data/modules";

export default function OverviewPanel({ state }) {
  const modules = state.modules;
  const completedTotal = MODULES.filter(m => modules[m.id]?.status === "completed").length;
  const pct = Math.round((completedTotal / 25) * 100);
  const weakestDomain = ["people", "process", "business"].reduce((lowest, key) => {
    const current = state.domainMastery?.[key] ?? 0;
    const lowestValue = state.domainMastery?.[lowest] ?? 0;
    return current < lowestValue ? key : lowest;
  }, "people");

  const stageStats = STAGES.map(s => {
    const stageMods = MODULES.filter(m => m.stage === s.id);
    const done = stageMods.filter(m => modules[m.id]?.status === "completed").length;
    return { ...s, total: stageMods.length, done };
  });

  const currentModule = MODULES.find(m => modules[m.id]?.status === "in-progress")
    || MODULES.find(m => modules[m.id]?.status === "not-started");
  const currentStage = currentModule ? STAGES.find(s => s.id === currentModule.stage) : null;
  const bookmarked = MODULES.filter(m => state.bookmarks?.[m.id]);
  const recommendedModules = MODULES
    .filter(m => modules[m.id]?.status !== "completed")
    .filter(m => m.id === currentModule?.id || m.domain.includes(weakestDomain))
    .slice(0, 3);

  const totalHours = MODULES.reduce((sum, m) => sum + (modules[m.id]?.timeSpent || 0), 0);
  const logEntries = state.studyLog?.length || 0;

  return (
    <div className="panel">
      <h2>📈 Overall Progress</h2>

      <div className="stats-grid">
        <div className="stat-card accent">
          <div className="stat-number">{completedTotal}/25</div>
          <div className="stat-label">Modules Completed</div>
          <div className="progress-bar-container">
            <div className="progress-bar" style={{ width: `${pct}%`, background: pct === 100 ? "#22c55e" : "#6366f1" }}></div>
          </div>
          <div className="stat-pct">{pct}%</div>
        </div>

        <div className="stat-card">
          <div className="stat-number">{totalHours.toFixed(1)}</div>
          <div className="stat-label">Total Study Hours</div>
        </div>

        <div className="stat-card">
          <div className="stat-number">{logEntries}</div>
          <div className="stat-label">Study Sessions</div>
        </div>

        <div className="stat-card">
          <div className="stat-number">{currentModule ? `Module ${String(currentModule.id).padStart(2, "0")}` : "—"}</div>
          <div className="stat-label">Current Focus</div>
          {currentModule && <div className="stat-sub">{currentModule.title}</div>}
        </div>
      </div>

      <h3>Stage Progress</h3>
      <div className="stage-progress-list">
        {stageStats.map(s => {
          const sp = s.total > 0 ? Math.round((s.done / s.total) * 100) : 0;
          return (
            <div key={s.id} className="stage-progress-row">
              <div className="stage-label">{s.icon} Stage {s.id}</div>
              <div className="stage-title">{s.title}</div>
              <div className="progress-bar-container flex-bar">
                <div className="progress-bar" style={{ width: `${sp}%`, background: s.color }}></div>
              </div>
              <div className="stage-count">{s.done}/{s.total}</div>
            </div>
          );
        })}
      </div>

      {currentStage && currentModule && (
        <div className="current-info">
          <span className="badge" style={{ background: currentStage.color }}>▶ {currentStage.icon} Stage {currentStage.id}</span>
          <span className="current-mod">Module {String(currentModule.id).padStart(2, "0")}: {currentModule.title}</span>
        </div>
      )}

      <h3>🎯 Domain Mastery</h3>
      <div className="domain-grid">
        {[
          { key: "people", label: "👥 People", weight: "42%", color: "#8b5cf6" },
          { key: "process", label: "⚙️ Process", weight: "50%", color: "#3b82f6" },
          { key: "business", label: "🏢 Business Env.", weight: "8%", color: "#f59e0b" },
        ].map(d => {
          const val = state.domainMastery?.[d.key] || 0;
          return (
            <div key={d.key} className="domain-card">
              <div className="domain-header">
                <span className="domain-name">{d.label}</span>
                <span className="domain-weight">{d.weight}</span>
              </div>
              <div className="progress-bar-container">
                <div className="progress-bar" style={{ width: `${val * 10}%`, background: d.color }}></div>
              </div>
              <div className="domain-score">{val}/10</div>
            </div>
          );
        })}
      </div>

      <h3>🧭 Recommended Next Steps</h3>
      <div className="overview-guidance-grid">
        <div className="overview-guidance-card">
          <div className="overview-guidance-title">Current path</div>
          <p>
            {currentModule
              ? `Continue with Module ${String(currentModule.id).padStart(2, "0")} — ${currentModule.title}.`
              : "You have completed the core path. Focus on mocks, review, and exam-day readiness."}
          </p>
        </div>
        <div className="overview-guidance-card">
          <div className="overview-guidance-title">Weakest domain</div>
          <p>
            {weakestDomain === "people" && "People is your lowest mastery area. Prioritize leadership, team, conflict, and stakeholder modules."}
            {weakestDomain === "process" && "Process is your lowest mastery area. Prioritize scope, schedule, cost, risk, and integration modules."}
            {weakestDomain === "business" && "Business is your lowest mastery area. Prioritize strategy, benefits, ethics, and exam mindset modules."}
          </p>
        </div>
        <div className="overview-guidance-card">
          <div className="overview-guidance-title">Revision stack</div>
          <p>
            {bookmarked.length > 0
              ? `You have ${bookmarked.length} bookmarked module${bookmarked.length > 1 ? "s" : ""} ready for fast review.`
              : "No bookmarks yet. Save difficult modules while reading to build your revision stack."}
          </p>
        </div>
      </div>

      {recommendedModules.length > 0 && (
        <div className="overview-next-list">
          {recommendedModules.map(mod => (
            <div key={mod.id} className="overview-next-item">
              <strong>Module {String(mod.id).padStart(2, "0")}</strong>
              <span>{mod.title}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
