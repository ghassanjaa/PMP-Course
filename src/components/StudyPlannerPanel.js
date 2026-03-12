import React, { useState } from "react";

const WEEK_TARGETS = [
  { modules: "01, 02, 03", focus: "Foundations Part 1" },
  { modules: "04, 05", focus: "Foundations Part 2" },
  { modules: "06, 07, 08", focus: "Core Knowledge Areas" },
  { modules: "09, 10, 11", focus: "Core Knowledge Areas" },
  { modules: "12, 13, 14, 15", focus: "Advanced Knowledge" },
  { modules: "16, 17, 18", focus: "Leadership & Strategy" },
  { modules: "19, 20, 21", focus: "Business & Exam Strategy" },
  { modules: "22, 23, 24, 25", focus: "Practice & Mock Exams" },
];

const MILESTONES = [
  "Stage 1 Complete", "Stage 2 Complete", "Stage 3 Complete", "Stage 4 Complete",
  "First Mock Exam ≥ 65%", "Mock Exam ≥ 75%", "All Formulas Memorized", "Exam Scheduled", "PMP EXAM DAY 🎉",
];

const CONFIDENCE_EMOJIS = ["😟", "😐", "🙂", "😊", "🤩"];

export default function StudyPlannerPanel({ state, updateWeeklyPlan, addStudyLog, removeStudyLog, updateJournal }) {
  const [activeSection, setActiveSection] = useState("planner");
  const [newLog, setNewLog] = useState({ date: new Date().toISOString().split("T")[0], modules: "", topics: "", hours: "", questions: "", confidence: 2, notes: "" });

  const handleAddLog = () => {
    if (!newLog.date) return;
    addStudyLog({ ...newLog, hours: parseFloat(newLog.hours) || 0, questions: parseInt(newLog.questions) || 0 });
    setNewLog({ date: new Date().toISOString().split("T")[0], modules: "", topics: "", hours: "", questions: "", confidence: 2, notes: "" });
  };

  const totalLogHours = (state.studyLog || []).reduce((sum, e) => sum + (e.hours || 0), 0);
  const totalLogQuestions = (state.studyLog || []).reduce((sum, e) => sum + (e.questions || 0), 0);

  return (
    <div className="panel">
      <h2>🗓️ Study Planner & Log</h2>

      <div className="sub-tabs">
        {[["planner", "📋 8-Week Plan"], ["log", "📅 Daily Log"], ["journal", "📓 Weekly Journal"]].map(([key, label]) => (
          <button key={key} className={`sub-tab ${activeSection === key ? "active" : ""}`} onClick={() => setActiveSection(key)}>
            {label}
          </button>
        ))}
      </div>

      {activeSection === "planner" && (
        <>
          <h3>8-Week Master Study Plan</h3>
          <div className="table-wrapper">
            <table className="planner-table">
              <thead>
                <tr><th>Week</th><th>Focus</th><th>Modules</th><th>Dates</th><th>Target Hrs</th><th>Actual Hrs</th><th>Status</th><th>Notes</th></tr>
              </thead>
              <tbody>
                {state.weeklyPlan.map((w, i) => (
                  <tr key={i} className={w.status === "completed" ? "done-row" : w.status === "in-progress" ? "active-row" : ""}>
                    <td className="week-num">Week {w.week}</td>
                    <td>{WEEK_TARGETS[i]?.focus}</td>
                    <td className="modules-cell">{WEEK_TARGETS[i]?.modules}</td>
                    <td><input type="text" placeholder="Mon → Sun" value={w.dates} onChange={e => updateWeeklyPlan(i, { dates: e.target.value })} /></td>
                    <td className="center">{i < 2 ? "7-14" : i < 7 ? "14-21" : "21-28"}</td>
                    <td><input type="number" min="0" step="0.5" value={w.actualHours || ""} onChange={e => updateWeeklyPlan(i, { actualHours: parseFloat(e.target.value) || 0 })} /></td>
                    <td>
                      <select value={w.status} onChange={e => updateWeeklyPlan(i, { status: e.target.value })}>
                        <option value="not-started">Not Started</option>
                        <option value="in-progress">In Progress</option>
                        <option value="completed">Completed</option>
                      </select>
                    </td>
                    <td><input type="text" value={w.notes} onChange={e => updateWeeklyPlan(i, { notes: e.target.value })} placeholder="Notes..." /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h3>Milestone Checkpoints</h3>
          <div className="milestones">
            {MILESTONES.map((m, i) => (
              <div key={i} className="milestone-item">
                <span className="milestone-icon">{i === MILESTONES.length - 1 ? "🏆" : "🏁"}</span>
                <span className="milestone-text">{m}</span>
              </div>
            ))}
          </div>
        </>
      )}

      {activeSection === "log" && (
        <>
          <h3>Daily Study Log</h3>

          <div className="stats-grid three">
            <div className="stat-card">
              <div className="stat-number">{(state.studyLog || []).length}</div>
              <div className="stat-label">Total Sessions</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">{totalLogHours.toFixed(1)}</div>
              <div className="stat-label">Total Hours</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">{totalLogQuestions}</div>
              <div className="stat-label">Questions Practiced</div>
            </div>
          </div>

          <div className="log-form">
            <h4>Add Study Session</h4>
            <div className="log-form-grid">
              <div className="form-field">
                <label>Date</label>
                <input type="date" value={newLog.date} onChange={e => setNewLog({ ...newLog, date: e.target.value })} />
              </div>
              <div className="form-field">
                <label>Modules</label>
                <input type="text" placeholder="e.g., 06, 07" value={newLog.modules} onChange={e => setNewLog({ ...newLog, modules: e.target.value })} />
              </div>
              <div className="form-field">
                <label>Topics</label>
                <input type="text" placeholder="What you studied" value={newLog.topics} onChange={e => setNewLog({ ...newLog, topics: e.target.value })} />
              </div>
              <div className="form-field">
                <label>Hours</label>
                <input type="number" min="0" step="0.25" value={newLog.hours} onChange={e => setNewLog({ ...newLog, hours: e.target.value })} />
              </div>
              <div className="form-field">
                <label>Questions</label>
                <input type="number" min="0" value={newLog.questions} onChange={e => setNewLog({ ...newLog, questions: e.target.value })} />
              </div>
              <div className="form-field">
                <label>Confidence</label>
                <div className="emoji-picker">
                  {CONFIDENCE_EMOJIS.map((e, i) => (
                    <span key={i} className={`emoji ${newLog.confidence === i ? "selected" : ""}`}
                      onClick={() => setNewLog({ ...newLog, confidence: i })}>{e}</span>
                  ))}
                </div>
              </div>
            </div>
            <button className="btn-primary" onClick={handleAddLog}>+ Add Session</button>
          </div>

          {(state.studyLog || []).length > 0 && (
            <div className="table-wrapper">
              <table className="log-table">
                <thead>
                  <tr><th>Date</th><th>Modules</th><th>Topics</th><th>Hours</th><th>Qs</th><th>Mood</th><th></th></tr>
                </thead>
                <tbody>
                  {[...(state.studyLog || [])].reverse().map(entry => (
                    <tr key={entry.id}>
                      <td>{entry.date}</td>
                      <td>{entry.modules}</td>
                      <td>{entry.topics}</td>
                      <td>{entry.hours}</td>
                      <td>{entry.questions}</td>
                      <td className="emoji-cell">{CONFIDENCE_EMOJIS[entry.confidence] || "🙂"}</td>
                      <td><button className="btn-sm btn-danger" onClick={() => removeStudyLog(entry.id)}>✕</button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </>
      )}

      {activeSection === "journal" && (
        <>
          <h3>📓 Weekly Reflections</h3>
          <div className="journal-weeks">
            {(state.journal || []).map((j, i) => (
              <details key={i} className="journal-entry">
                <summary>
                  <span className="journal-week">Week {j.week}</span>
                  <span className="journal-dates">{j.dateRange || "Dates not set"}</span>
                  {j.confidence > 0 && <span className="journal-mood">{CONFIDENCE_EMOJIS[j.confidence - 1]}</span>}
                </summary>
                <div className="journal-content">
                  <div className="form-field">
                    <label>Date range</label>
                    <input type="text" placeholder="e.g., Mar 1 - Mar 7" value={j.dateRange} onChange={e => updateJournal(i, { dateRange: e.target.value })} />
                  </div>
                  <div className="form-field">
                    <label>What I learned this week</label>
                    <textarea rows="3" value={j.learned} onChange={e => updateJournal(i, { learned: e.target.value })} placeholder="Key things I learned..."></textarea>
                  </div>
                  <div className="form-field">
                    <label>What was challenging</label>
                    <textarea rows="2" value={j.challenging} onChange={e => updateJournal(i, { challenging: e.target.value })} placeholder="Difficult topics or struggles..."></textarea>
                  </div>
                  <div className="form-field">
                    <label>Key "aha" moments</label>
                    <textarea rows="2" value={j.aha} onChange={e => updateJournal(i, { aha: e.target.value })} placeholder="Breakthrough insights..."></textarea>
                  </div>
                  <div className="form-field">
                    <label>Plan for next week</label>
                    <textarea rows="2" value={j.nextPlan} onChange={e => updateJournal(i, { nextPlan: e.target.value })} placeholder="What to focus on next..."></textarea>
                  </div>
                  <div className="form-field">
                    <label>Confidence level</label>
                    <div className="emoji-picker">
                      {CONFIDENCE_EMOJIS.map((e, ci) => (
                        <span key={ci} className={`emoji ${j.confidence === ci + 1 ? "selected" : ""}`}
                          onClick={() => updateJournal(i, { confidence: ci + 1 })}>{e}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </details>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
