import React, { useMemo } from "react";
import { MODULES, STAGES } from "../data/modules";

// Simple SVG radar chart for domain mastery
function RadarChart({ data, size = 220 }) {
  const labels = data.map(d => d.label);
  const values = data.map(d => d.value / 10); // normalize 0-1
  const n = labels.length;
  const cx = size / 2, cy = size / 2, r = size * 0.38;
  const angle = (i) => (Math.PI * 2 * i / n) - Math.PI / 2;

  const hexPoints = (scale) => labels.map((_, i) => {
    const a = angle(i);
    return `${cx + r * scale * Math.cos(a)},${cy + r * scale * Math.sin(a)}`;
  }).join(" ");

  const dataPoints = values.map((v, i) => {
    const a = angle(i);
    return `${cx + r * v * Math.cos(a)},${cy + r * v * Math.sin(a)}`;
  }).join(" ");

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="radar-chart">
      {[0.2, 0.4, 0.6, 0.8, 1.0].map(sc => (
        <polygon key={sc} points={hexPoints(sc)} fill="none" stroke="var(--border)" strokeWidth="1" />
      ))}
      {labels.map((_, i) => {
        const a = angle(i);
        return <line key={i} x1={cx} y1={cy} x2={cx + r * Math.cos(a)} y2={cy + r * Math.sin(a)} stroke="var(--border)" strokeWidth="1" />;
      })}
      <polygon points={dataPoints} fill="rgba(99,102,241,0.25)" stroke="#6366f1" strokeWidth="2" />
      {values.map((v, i) => {
        const a = angle(i);
        return <circle key={i} cx={cx + r * v * Math.cos(a)} cy={cy + r * v * Math.sin(a)} r="4" fill="#6366f1" />;
      })}
      {labels.map((label, i) => {
        const a = angle(i);
        const lx = cx + (r + 24) * Math.cos(a);
        const ly = cy + (r + 24) * Math.sin(a);
        return (
          <text key={i} x={lx} y={ly} textAnchor="middle" dominantBaseline="middle" fontSize="10" fill="var(--text-dim)">{label}</text>
        );
      })}
    </svg>
  );
}

// Simple SVG line chart
function LineChart({ data, label, color = "#6366f1", height = 120 }) {
  if (!data || data.length < 2) return <div className="chart-empty">Not enough data yet.</div>;
  const w = 400, h = height, pad = 30;
  const minV = Math.min(...data.map(d => d.value));
  const maxV = Math.max(...data.map(d => d.value));
  const range = maxV - minV || 1;
  const xs = data.map((_, i) => pad + (i / (data.length - 1)) * (w - pad * 2));
  const ys = data.map(d => h - pad - ((d.value - minV) / range) * (h - pad * 2));
  const path = xs.map((x, i) => `${i === 0 ? "M" : "L"}${x},${ys[i]}`).join(" ");
  const area = `${path} L${xs[xs.length - 1]},${h - pad} L${xs[0]},${h - pad} Z`;

  return (
    <svg className="line-chart" viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none">
      <defs>
        <linearGradient id={`grad-${label}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.3" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={area} fill={`url(#grad-${label})`} />
      <path d={path} fill="none" stroke={color} strokeWidth="2.5" />
      {xs.map((x, i) => (
        <g key={i}>
          <circle cx={x} cy={ys[i]} r="4" fill={color} />
          <text x={x} y={h - 6} textAnchor="middle" fontSize="9" fill="var(--text-dim)">{data[i].label}</text>
        </g>
      ))}
      <text x={pad} y={pad - 8} fontSize="9" fill="var(--text-dim)">{maxV}%</text>
      <text x={pad} y={h - pad + 16} fontSize="9" fill="var(--text-dim)">{minV}%</text>
    </svg>
  );
}

// Bar chart component
function BarChart({ data, color = "#6366f1" }) {
  if (!data || data.length === 0) return null;
  const maxV = Math.max(...data.map(d => d.value), 1);
  return (
    <div className="bar-chart">
      {data.map(d => (
        <div key={d.label} className="bar-item">
          <div className="bar-label">{d.label}</div>
          <div className="bar-track">
            <div className="bar-fill" style={{ width: `${(d.value / maxV) * 100}%`, background: color }}></div>
            <span className="bar-value">{d.value}{d.suffix || ""}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function AnalyticsPanel({ state }) {
  const { modules, examScores, studyLog, domainMastery, knowledgeAreas, formulas } = state;

  // Study hours per day (last 14 days)
  const studyByDay = useMemo(() => {
    const map = {};
    (studyLog || []).forEach(log => {
      if (log.date) {
        map[log.date] = (map[log.date] || 0) + (parseFloat(log.hours) || 0);
      }
    });
    return Object.entries(map).sort().slice(-14).map(([d, v]) => ({ label: d.slice(5), value: v }));
  }, [studyLog]);

  // Exam score trend
  const examTrend = useMemo(() => {
    return examScores
      .filter(e => e.total && e.maxTotal)
      .map(e => ({ label: e.name.split("—")[0].trim(), value: Math.round(parseFloat(e.total) / e.maxTotal * 100) }));
  }, [examScores]);

  // Module completion by stage
  const stageProgress = STAGES.map(stage => {
    const stageMods = MODULES.filter(m => m.stage === stage.id);
    const done = stageMods.filter(m => modules[m.id]?.status === "completed").length;
    return { label: `S${stage.id}`, value: Math.round(done / stageMods.length * 100), color: stage.color };
  });

  // Total completed modules
  const completedCount = MODULES.filter(m => modules[m.id]?.status === "completed").length;
  const inProgressCount = MODULES.filter(m => modules[m.id]?.status === "in-progress").length;
  const totalHours = (studyLog || []).reduce((sum, l) => sum + (parseFloat(l.hours) || 0), 0);
  const totalSessions = (studyLog || []).length;

  // Knowledge area mastery radar data
  const kaData = [
    { label: "People", value: domainMastery.people || 0 },
    { label: "Process", value: domainMastery.process || 0 },
    { label: "Business", value: domainMastery.business || 0 },
  ];

  // Formula mastery
  const evmMastered = Object.values(formulas?.evm || {}).filter(f => f.confidence >= 4).length;
  const otherMastered = Object.values(formulas?.other || {}).filter(f => f.confidence >= 4).length;

  // Predicted pass probability
  const avgExamScore = examTrend.length > 0 ? examTrend.reduce((s, e) => s + e.value, 0) / examTrend.length : 0;
  const modCompletion = completedCount / MODULES.length;
  const formulaMastery = (evmMastered + otherMastered) / (8 + 9);
  const predictedPass = Math.round((avgExamScore * 0.5 + modCompletion * 100 * 0.3 + formulaMastery * 100 * 0.2));

  // Learning velocity (modules per week from studyLog dates)
  const weeklyModules = useMemo(() => {
    const completedWithDate = MODULES
      .filter(m => modules[m.id]?.status === "completed" && modules[m.id]?.dateCompleted)
      .map(m => modules[m.id].dateCompleted);
    const weekMap = {};
    completedWithDate.forEach(d => {
      const date = new Date(d);
      const week = `W${Math.ceil((date - new Date(date.getFullYear(), 0, 1)) / 604800000)}`;
      weekMap[week] = (weekMap[week] || 0) + 1;
    });
    return Object.entries(weekMap).sort().slice(-8).map(([l, v]) => ({ label: l, value: v }));
  }, [modules]);

  return (
    <div className="panel">
      <h2>📊 Analytics & Insights</h2>

      {/* Summary Stats */}
      <div className="stats-grid four">
        <div className="stat-card">
          <div className="stat-number">{completedCount}</div>
          <div className="stat-label">Modules Completed</div>
          <div className="stat-sub">of 25 total</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{totalHours.toFixed(1)}h</div>
          <div className="stat-label">Total Study Time</div>
          <div className="stat-sub">{totalSessions} sessions</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{avgExamScore > 0 ? Math.round(avgExamScore) + "%" : "—"}</div>
          <div className="stat-label">Avg. Exam Score</div>
          <div className="stat-sub">{examTrend.length} exams taken</div>
        </div>
        <div className="stat-card">
          <div className={`stat-number ${predictedPass >= 70 ? "pass-color" : "fail-color"}`}>{predictedPass > 0 ? predictedPass + "%" : "—"}</div>
          <div className="stat-label">Predicted Pass</div>
          <div className="stat-sub">Based on all metrics</div>
        </div>
      </div>

      <div className="analytics-grid">
        {/* Domain Radar */}
        <div className="analytics-card">
          <h3>🎯 Domain Mastery Radar</h3>
          <div className="radar-center">
            <RadarChart data={kaData} />
          </div>
          <div className="radar-legend">
            {kaData.map(d => (
              <div key={d.label} className="radar-legend-item">
                <span>{d.label}</span>
                <strong>{d.value}/10</strong>
              </div>
            ))}
          </div>
        </div>

        {/* Stage Progress */}
        <div className="analytics-card">
          <h3>📚 Stage Progress</h3>
          {STAGES.map((stage, i) => (
            <div key={stage.id} className="stage-progress-row">
              <div className="spr-label">{stage.icon} {stage.title}</div>
              <div className="progress-bar-container">
                <div className="progress-bar" style={{ width: `${stageProgress[i].value}%`, background: stage.color }}></div>
              </div>
              <span className="spr-pct">{stageProgress[i].value}%</span>
            </div>
          ))}
          <div className="stage-progress-row" style={{ marginTop: 16 }}>
            <div className="spr-label">🔶 In Progress</div>
            <strong style={{ color: "#f59e0b" }}>{inProgressCount} modules</strong>
          </div>
        </div>

        {/* Exam Score Trend */}
        <div className="analytics-card full-width">
          <h3>📈 Exam Score Trend</h3>
          {examTrend.length > 0 ? (
            <LineChart data={examTrend} label="exams" color="#6366f1" />
          ) : (
            <div className="chart-empty">No exam scores recorded yet. Complete practice exams in the Exams tab.</div>
          )}
        </div>

        {/* Study Hours Timeline */}
        <div className="analytics-card full-width">
          <h3>⏱️ Daily Study Hours (Last 14 Days)</h3>
          {studyByDay.length > 0 ? (
            <BarChart data={studyByDay.map(d => ({ label: d.label, value: d.value, suffix: "h" }))} color="#22c55e" />
          ) : (
            <div className="chart-empty">No study sessions logged yet. Track sessions in the Planner tab.</div>
          )}
        </div>

        {/* Learning Velocity */}
        <div className="analytics-card">
          <h3>🚀 Learning Velocity</h3>
          <p className="help-text" style={{ margin: "0 0 12px 0" }}>Modules completed per week</p>
          {weeklyModules.length > 0 ? (
            <BarChart data={weeklyModules.map(d => ({ label: d.label, value: d.value, suffix: " mods" }))} color="#f59e0b" />
          ) : (
            <div className="chart-empty">Mark modules complete with dates to see velocity.</div>
          )}
        </div>

        {/* Formula Mastery */}
        <div className="analytics-card">
          <h3>🧮 Formula Mastery</h3>
          <div className="formula-mastery-bars">
            <div className="fm-row">
              <span>EVM Formulas</span>
              <div className="progress-bar-container" style={{ flex: 1, margin: "0 12px" }}>
                <div className="progress-bar" style={{ width: `${(evmMastered / 8) * 100}%`, background: "#6366f1" }}></div>
              </div>
              <span>{evmMastered}/8</span>
            </div>
            <div className="fm-row">
              <span>Other Formulas</span>
              <div className="progress-bar-container" style={{ flex: 1, margin: "0 12px" }}>
                <div className="progress-bar" style={{ width: `${(otherMastered / 9) * 100}%`, background: "#22c55e" }}></div>
              </div>
              <span>{otherMastered}/9</span>
            </div>
          </div>
          <div style={{ marginTop: 24 }}>
            <h4>🔮 Predicted Pass Probability</h4>
            <div className="predicted-pass-bar">
              <div className="pp-fill" style={{ width: `${Math.min(100, predictedPass)}%`, background: predictedPass >= 70 ? "#22c55e" : predictedPass >= 50 ? "#f59e0b" : "#ef4444" }}></div>
            </div>
            <div className="pp-label">{predictedPass > 0 ? `${predictedPass}%` : "Complete more activities to calculate"}</div>
            <div className="pp-breakdown">
              <span>Exams (50%): {avgExamScore.toFixed(0)}%</span>
              <span>Modules (30%): {Math.round(modCompletion * 100)}%</span>
              <span>Formulas (20%): {Math.round(formulaMastery * 100)}%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
