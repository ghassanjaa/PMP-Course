import React, { useState } from "react";
import { MODULES, STAGES } from "../data/modules";

const RATING_LABELS = ["Not started", "Aware", "Basic", "Comfortable", "Strong", "Mastery"];

function ModuleRow({ mod, modState, onUpdate, onToggleCheck, onReadModule }) {
  const [expanded, setExpanded] = useState(false);
  const checkDone = Object.values(modState.checklist).filter(Boolean).length;
  const checkTotal = Object.keys(modState.checklist).length;
  const statusColors = { "not-started": "#64748b", "in-progress": "#f59e0b", completed: "#22c55e" };

  return (
    <div className={`module-row ${modState.status}`}>
      <div className="module-main" onClick={() => setExpanded(!expanded)}>
        <div className="module-num">{String(mod.id).padStart(2, "0")}</div>
        <div className="module-info">
          <div className="module-title">{mod.title}</div>
          <div className="module-meta">
            <span className="status-dot" style={{ background: statusColors[modState.status] }}></span>
            <span>{modState.status.replace("-", " ")}</span>
            {modState.timeSpent > 0 && <span>• {modState.timeSpent}hr</span>}
            <span>• Checklist {checkDone}/{checkTotal}</span>
          </div>
        </div>
        <div className="module-rating">
          {[1,2,3,4,5].map(r => (
            <span key={r}
              className={`star ${r <= modState.rating ? "filled" : ""}`}
              onClick={e => { e.stopPropagation(); onUpdate(mod.id, { rating: r === modState.rating ? 0 : r }); }}
            >★</span>
          ))}
        </div>
        <button className="btn-read" onClick={e => { e.stopPropagation(); onReadModule(mod); }}>📖 Read</button>
        <div className="module-expand">{expanded ? "▾" : "▸"}</div>
      </div>

      {expanded && (
        <div className="module-detail">
          <div className="detail-row">
            <label>Status</label>
            <select value={modState.status} onChange={e => onUpdate(mod.id, { status: e.target.value })}>
              <option value="not-started">Not Started</option>
              <option value="in-progress">In Progress</option>
              <option value="completed">Completed</option>
            </select>
          </div>
          <div className="detail-row">
            <label>Date Started</label>
            <input type="date" value={modState.dateStarted} onChange={e => onUpdate(mod.id, { dateStarted: e.target.value })} />
          </div>
          <div className="detail-row">
            <label>Date Completed</label>
            <input type="date" value={modState.dateCompleted} onChange={e => onUpdate(mod.id, { dateCompleted: e.target.value })} />
          </div>
          <div className="detail-row">
            <label>Time Spent (hours)</label>
            <input type="number" min="0" step="0.5" value={modState.timeSpent} onChange={e => onUpdate(mod.id, { timeSpent: parseFloat(e.target.value) || 0 })} />
          </div>
          <div className="detail-row">
            <label>Rating: {RATING_LABELS[modState.rating] || "Not rated"}</label>
          </div>
          <div className="detail-row">
            <label>Notes</label>
            <textarea value={modState.notes} onChange={e => onUpdate(mod.id, { notes: e.target.value })} placeholder="Your notes..."></textarea>
          </div>
          <div className="checklist">
            <h4>Module Checklist</h4>
            {mod.checklist.map((item, i) => (
              <label key={i} className="check-item">
                <input type="checkbox" checked={!!modState.checklist[i]} onChange={() => onToggleCheck(mod.id, i)} />
                <span>{item}</span>
              </label>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default function ModulesPanel({ state, updateModule, toggleChecklist, setActiveTab }) {
  const [activeStage, setActiveStage] = useState(1);

  const stageMods = MODULES.filter(m => m.stage === activeStage);
  const stage = STAGES.find(s => s.id === activeStage);
  const done = stageMods.filter(m => state.modules[m.id]?.status === "completed").length;
  const pct = stageMods.length > 0 ? Math.round((done / stageMods.length) * 100) : 0;

  return (
    <div className="panel">
      <h2>📚 Module Tracker</h2>

      <div className="stage-tabs">
        {STAGES.map(s => (
          <button
            key={s.id}
            className={`stage-tab ${activeStage === s.id ? "active" : ""}`}
            style={activeStage === s.id ? { borderColor: s.color, color: s.color } : {}}
            onClick={() => setActiveStage(s.id)}
          >
            {s.icon} Stage {s.id}
          </button>
        ))}
      </div>

      <div className="stage-header">
        <h3>{stage.icon} Stage {stage.id}: {stage.title}</h3>
        <div className="progress-bar-container" style={{ maxWidth: 300 }}>
          <div className="progress-bar" style={{ width: `${pct}%`, background: stage.color }}></div>
        </div>
        <span className="stage-pct">{done}/{stageMods.length} — {pct}%</span>
      </div>

      <div className="module-list">
        {stageMods.map(mod => (
          <ModuleRow
            key={mod.id}
            mod={mod}
            modState={state.modules[mod.id]}
            onUpdate={updateModule}
            onToggleCheck={toggleChecklist}
            onReadModule={(m) => { window.location.hash = `learn-${m.id}`; setActiveTab("learn"); }}
          />
        ))}
      </div>
    </div>
  );
}
