import React from "react";

export default function ExamScoresPanel({ state, updateExamScore, addExamScore }) {
  const scores = state.examScores;

  const validScores = scores.filter(s => s.total && s.maxTotal);
  const avgPct = validScores.length > 0
    ? Math.round(validScores.reduce((sum, s) => sum + (parseInt(s.total) / s.maxTotal) * 100, 0) / validScores.length)
    : 0;

  return (
    <div className="panel">
      <h2>📝 Practice Exam Scores & Analytics</h2>

      {validScores.length > 0 && (
        <div className="stats-grid three">
          <div className="stat-card">
            <div className="stat-number">{validScores.length}</div>
            <div className="stat-label">Exams Taken</div>
          </div>
          <div className="stat-card accent">
            <div className="stat-number">{avgPct}%</div>
            <div className="stat-label">Average Score</div>
          </div>
          <div className="stat-card">
            <div className="stat-number" style={{ color: avgPct >= 75 ? "#22c55e" : "#ef4444" }}>
              {avgPct >= 75 ? "BENCHMARK" : "BUILDING"}
            </div>
            <div className="stat-label">Benchmark: 75%+</div>
          </div>
        </div>
      )}

      <div className="table-wrapper">
        <table className="score-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Exam</th>
              <th>Date</th>
              <th>People</th>
              <th>Process</th>
              <th>Business</th>
              <th>Total</th>
              <th>%</th>
              <th>Time</th>
              <th>Pass</th>
            </tr>
          </thead>
          <tbody>
            {scores.map((s, i) => {
              const pct = s.total && s.maxTotal ? Math.round((parseInt(s.total) / s.maxTotal) * 100) : null;
              return (
                <tr key={s.id} className={pct !== null && pct >= 75 ? "pass-row" : ""}>
                  <td>{i + 1}</td>
                  <td className="exam-name">{s.name}</td>
                  <td><input type="date" value={s.date} onChange={e => updateExamScore(i, { date: e.target.value })} /></td>
                  <td><input type="text" className="score-input" value={s.people} placeholder="—" onChange={e => updateExamScore(i, { people: e.target.value })} /></td>
                  <td><input type="text" className="score-input" value={s.process} placeholder="—" onChange={e => updateExamScore(i, { process: e.target.value })} /></td>
                  <td><input type="text" className="score-input" value={s.business} placeholder="—" onChange={e => updateExamScore(i, { business: e.target.value })} /></td>
                  <td>
                    <input type="text" className="score-input" value={s.total} placeholder={`/${s.maxTotal}`} onChange={e => updateExamScore(i, { total: e.target.value })} />
                    <span className="max-score">/{s.maxTotal}</span>
                  </td>
                  <td className={`pct-cell ${pct !== null ? (pct >= 75 ? "pass" : "fail") : ""}`}>
                    {pct !== null ? `${pct}%` : "—"}
                  </td>
                  <td><input type="text" className="score-input" value={s.time} placeholder="min" onChange={e => updateExamScore(i, { time: e.target.value })} /></td>
                  <td>
                    <input type="checkbox" checked={s.passed} onChange={e => updateExamScore(i, { passed: e.target.checked })} />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div style={{ marginTop: '12px' }}>
        <button className="btn-primary" onClick={() => addExamScore({
          name: `Custom Exam #${scores.filter(s => s.name.startsWith('Custom')).length + 1}`,
          date: "", people: "", process: "", business: "", total: "",
          maxTotal: 180, time: "", passed: false
        })}>➕ Add Exam Row</button>
      </div>

      {validScores.length > 0 && (
        <div className="score-chart">
          <h3>Score Trend</h3>
          <div className="bar-chart">
            {validScores.map((s, i) => {
              const pct = Math.round((parseInt(s.total) / s.maxTotal) * 100);
              return (
                <div key={i} className="bar-col">
                  <div className="bar-value">{pct}%</div>
                  <div className="bar-track">
                    <div className="bar-fill" style={{
                      height: `${pct}%`,
                      background: pct >= 75 ? "#22c55e" : pct >= 60 ? "#f59e0b" : "#ef4444"
                    }}></div>
                    <div className="bar-target" style={{ bottom: "75%" }}></div>
                  </div>
                  <div className="bar-label">{s.name.split("—")[0].trim()}</div>
                </div>
              );
            })}
          </div>
          <div className="chart-legend">
            <span className="legend-item"><span className="legend-dot" style={{ background: "#22c55e" }}></span>≥75% Benchmark</span>
            <span className="legend-item"><span className="legend-dot" style={{ background: "#f59e0b" }}></span>60-74%</span>
            <span className="legend-item"><span className="legend-dot" style={{ background: "#ef4444" }}></span>&lt;60%</span>
          </div>
        </div>
      )}
    </div>
  );
}
