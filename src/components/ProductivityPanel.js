import React, { useState, useEffect, useRef, useCallback } from "react";

// ============================================================
// POMODORO TIMER
// ============================================================
function PomodoroTimer({ onSessionComplete, pomodoroSettings, onSettingsChange }) {
  const [mode, setMode] = useState("work"); // work | short | long
  const [isRunning, setIsRunning] = useState(false);
  const [timeLeft, setTimeLeft] = useState((pomodoroSettings?.work || 25) * 60);
  const [sessions, setSessions] = useState(0);
  const [customWork, setCustomWork] = useState(pomodoroSettings?.work || 25);
  const [customShort, setCustomShort] = useState(pomodoroSettings?.short || 5);
  const [customLong, setCustomLong] = useState(pomodoroSettings?.long || 15);
  const audioRef = useRef(null);

  const DURATIONS = { work: customWork * 60, short: customShort * 60, long: customLong * 60 };
  const MODE_LABELS = { work: "🍅 Focus", short: "☕ Short Break", long: "🌿 Long Break" };
  const MODE_COLORS = { work: "#ef4444", short: "#22c55e", long: "#3b82f6" };

  useEffect(() => {
    setTimeLeft(DURATIONS[mode]);
    setIsRunning(false);
  }, [mode, customWork, customShort, customLong]);

  useEffect(() => {
    if (!isRunning) return;
    const interval = setInterval(() => {
      setTimeLeft(t => {
        if (t <= 1) {
          clearInterval(interval);
          setIsRunning(false);
          if (mode === "work") {
            setSessions(s => s + 1);
            onSessionComplete?.();
            // Play notification
            try {
              const ctx = new AudioContext();
              const osc = ctx.createOscillator();
              osc.connect(ctx.destination);
              osc.frequency.setValueAtTime(880, ctx.currentTime);
              osc.start();
              osc.stop(ctx.currentTime + 0.3);
            } catch {}
          }
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [isRunning, mode, onSessionComplete]);

  const reset = () => { setIsRunning(false); setTimeLeft(DURATIONS[mode]); };
  const mm = Math.floor(timeLeft / 60).toString().padStart(2, "0");
  const ss = (timeLeft % 60).toString().padStart(2, "0");
  const pct = ((DURATIONS[mode] - timeLeft) / DURATIONS[mode]) * 100;

  return (
    <div className="pomodoro-card">
      <div className="pomodoro-mode-btns">
        {Object.entries(MODE_LABELS).map(([k, v]) => (
          <button key={k} className={`pom-mode-btn ${mode === k ? "active" : ""}`} style={mode === k ? { background: MODE_COLORS[k] } : {}} onClick={() => setMode(k)}>{v}</button>
        ))}
      </div>

      <div className="pomodoro-ring" style={{ "--pct": `${pct}%`, "--color": MODE_COLORS[mode] }}>
        <svg className="pom-svg" viewBox="0 0 120 120">
          <circle cx="60" cy="60" r="54" fill="none" stroke="var(--border)" strokeWidth="8" />
          <circle cx="60" cy="60" r="54" fill="none" stroke={MODE_COLORS[mode]} strokeWidth="8"
            strokeDasharray={`${2 * Math.PI * 54}`}
            strokeDashoffset={`${2 * Math.PI * 54 * (1 - pct / 100)}`}
            strokeLinecap="round" transform="rotate(-90 60 60)" />
        </svg>
        <div className="pom-time">{mm}:{ss}</div>
        <div className="pom-mode-label">{MODE_LABELS[mode]}</div>
      </div>

      <div className="pom-controls">
        <button className="pom-btn reset" onClick={reset}>↺ Reset</button>
        <button className="pom-btn main" style={{ background: MODE_COLORS[mode] }} onClick={() => setIsRunning(!isRunning)}>
          {isRunning ? "⏸ Pause" : "▶ Start"}
        </button>
        <button className="pom-btn skip" onClick={() => setMode(mode === "work" ? (sessions % 4 === 3 ? "long" : "short") : "work")}>⏭ Skip</button>
      </div>

      <div className="pom-stats">
        <span>🍅 Sessions today: <strong>{sessions}</strong></span>
        <span>⏱ Focus time: <strong>{Math.round(sessions * customWork)}m</strong></span>
      </div>

      <details className="pom-settings">
        <summary>⚙️ Settings</summary>
        <div className="pom-settings-grid">
          {[["Focus (min)", customWork, v => { setCustomWork(v); onSettingsChange?.({ work: v }); }],
            ["Short Break (min)", customShort, v => { setCustomShort(v); onSettingsChange?.({ short: v }); }],
            ["Long Break (min)", customLong, v => { setCustomLong(v); onSettingsChange?.({ long: v }); }]].map(([label, val, setter]) => (
            <div key={label} className="pom-setting-row">
              <label>{label}</label>
              <input type="number" min="1" max="90" value={val} onChange={e => setter(parseInt(e.target.value) || 1)} />
            </div>
          ))}
        </div>
      </details>
    </div>
  );
}

// ============================================================
// STUDY STREAK
// ============================================================
function StudyStreak({ studyLog }) {
  const today = new Date().toISOString().split("T")[0];
  const dates = [...new Set((studyLog || []).map(l => l.date).filter(Boolean))].sort();

  // Calculate current streak
  let streak = 0;
  let checkDate = new Date(today);
  while (true) {
    const ds = checkDate.toISOString().split("T")[0];
    if (dates.includes(ds)) { streak++; checkDate.setDate(checkDate.getDate() - 1); }
    else break;
  }

  // Longest streak
  let longest = 0, cur = 0;
  for (let i = 0; i < dates.length; i++) {
    if (i === 0) { cur = 1; longest = 1; continue; }
    const d1 = new Date(dates[i-1]), d2 = new Date(dates[i]);
    const diff = (d2 - d1) / 86400000;
    if (diff === 1) { cur++; longest = Math.max(longest, cur); }
    else { cur = 1; }
  }

  // Last 30 days heatmap
  const last30 = Array.from({ length: 30 }, (_, i) => {
    const d = new Date(today);
    d.setDate(d.getDate() - (29 - i));
    const ds = d.toISOString().split("T")[0];
    const hours = (studyLog || []).filter(l => l.date === ds).reduce((s, l) => s + (parseFloat(l.hours) || 0), 0);
    return { date: ds, hours, day: d.toLocaleDateString("en", { weekday: "short" }) };
  });

  return (
    <div className="streak-card">
      <div className="streak-stats">
        <div className="streak-stat">
          <div className="streak-number" style={{ color: "#f59e0b" }}>🔥 {streak}</div>
          <div className="streak-label">Day Streak</div>
        </div>
        <div className="streak-stat">
          <div className="streak-number" style={{ color: "#6366f1" }}>⚡ {longest}</div>
          <div className="streak-label">Best Streak</div>
        </div>
        <div className="streak-stat">
          <div className="streak-number">{dates.length}</div>
          <div className="streak-label">Study Days</div>
        </div>
      </div>

      <h4>Last 30 Days</h4>
      <div className="heatmap">
        {last30.map(d => {
          const intensity = d.hours === 0 ? 0 : d.hours < 1 ? 1 : d.hours < 2 ? 2 : d.hours < 3 ? 3 : 4;
          return (
            <div key={d.date} className={`heatmap-cell intensity-${intensity}`} title={`${d.date}: ${d.hours}h`}>
              <span className="heatmap-tooltip">{d.date}<br/>{d.hours > 0 ? `${d.hours}h studied` : "No study"}</span>
            </div>
          );
        })}
      </div>
      <div className="heatmap-legend">
        <span>Less</span>
        {[0,1,2,3,4].map(i => <div key={i} className={`heatmap-cell intensity-${i}`} style={{ display: "inline-block" }}></div>)}
        <span>More</span>
      </div>
    </div>
  );
}

// ============================================================
// EXAM COUNTDOWN
// ============================================================
function ExamCountdown({ examDay, updateExamDay }) {
  const today = new Date();
  const examDate = examDay?.date ? new Date(examDay.date) : null;
  const daysLeft = examDate ? Math.ceil((examDate - today) / 86400000) : null;

  return (
    <div className="countdown-card">
      <h3>🎯 Exam Day Countdown</h3>
      {daysLeft !== null ? (
        <div className="countdown-display">
          <div className={`countdown-number ${daysLeft <= 7 ? "urgent" : daysLeft <= 30 ? "soon" : ""}`}>
            {daysLeft > 0 ? daysLeft : daysLeft === 0 ? "TODAY!" : `${Math.abs(daysLeft)} days ago`}
          </div>
          {daysLeft > 0 && <div className="countdown-label">days until your PMP exam</div>}
          <div className="countdown-date">{examDate.toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}</div>
          {daysLeft > 0 && (
            <div className="countdown-milestones">
              {daysLeft <= 7 && <div className="countdown-alert urgent">⚠️ Final week! Focus on formula review and rest.</div>}
              {daysLeft > 7 && daysLeft <= 30 && <div className="countdown-alert soon">📅 One month out! Complete mock exams.</div>}
              {daysLeft > 30 && <div className="countdown-alert">📚 Stay consistent. {Math.floor(daysLeft/7)} weeks remaining.</div>}
            </div>
          )}
        </div>
      ) : (
        <div className="countdown-empty">
          <p>Set your exam date to see the countdown.</p>
        </div>
      )}
      <div className="countdown-form">
        <label>Exam Date</label>
        <input type="date" value={examDay?.date || ""} onChange={e => updateExamDay({ date: e.target.value })} />
        <label>Exam Center</label>
        <input type="text" placeholder="Pearson VUE / Online proctored" value={examDay?.center || ""} onChange={e => updateExamDay({ center: e.target.value })} />
        <label>PMI ID</label>
        <input type="text" placeholder="Your PMI ID" value={examDay?.pmiId || ""} onChange={e => updateExamDay({ pmiId: e.target.value })} />
      </div>
    </div>
  );
}

// ============================================================
// NOTIFICATION SCHEDULER 
// ============================================================
function StudyReminders() {
  const [permission, setPermission] = useState(Notification.permission);
  const [reminderTime, setReminderTime] = useState("09:00");
  const [enabled, setEnabled] = useState(() => {
    return localStorage.getItem("pmp-reminder-enabled") === "true";
  });

  const requestPermission = async () => {
    const p = await Notification.requestPermission();
    setPermission(p);
  };

  const toggleReminder = () => {
    const next = !enabled;
    setEnabled(next);
    localStorage.setItem("pmp-reminder-enabled", next);
    if (next && permission === "granted") {
      new Notification("🎓 PMP Study Reminder", {
        body: `Your daily reminder is set for ${reminderTime}. Keep studying!`,
        icon: "/favicon.ico",
      });
    }
  };

  return (
    <div className="reminder-card">
      <h3>🔔 Study Reminders</h3>
      {permission === "denied" && (
        <div className="reminder-blocked">⚠️ Notifications are blocked. Enable them in browser settings.</div>
      )}
      {permission !== "granted" && permission !== "denied" && (
        <button className="btn-primary" onClick={requestPermission}>Enable Notifications</button>
      )}
      {permission === "granted" && (
        <>
          <div className="reminder-setup">
            <label>Daily reminder time</label>
            <input type="time" value={reminderTime} onChange={e => setReminderTime(e.target.value)} />
          </div>
          <div className="reminder-toggle">
            <label className="toggle-switch">
              <input type="checkbox" checked={enabled} onChange={toggleReminder} />
              <span className="toggle-knob"></span>
            </label>
            <span>{enabled ? "✅ Reminders enabled" : "Reminders disabled"}</span>
          </div>
        </>
      )}
      <p className="help-text">Browser notifications remind you to study each day.</p>
    </div>
  );
}

// ============================================================
// MAIN PRODUCTIVITY PANEL
// ============================================================
export default function ProductivityPanel({ state, addStudyLog, updateExamDay, updatePomodoroSettings, incrementPomodoroSessions }) {
  return (
    <div className="panel">
      <h2>⚡ Productivity Tools</h2>
      <div className="productivity-grid">
        <div className="productivity-col">
          <PomodoroTimer
            pomodoroSettings={state.pomodoroSettings}
            onSettingsChange={updatePomodoroSettings}
            onSessionComplete={() => {
              const today = new Date().toISOString().split("T")[0];
              addStudyLog({ date: today, hours: (state.pomodoroSettings?.work || 25) / 60, topic: "Pomodoro session", notes: "Auto-logged" });
              incrementPomodoroSessions?.();
            }}
          />
        </div>
        <div className="productivity-col">
          <StudyStreak studyLog={state.studyLog} />
          <ExamCountdown examDay={state.examDay} updateExamDay={updateExamDay} />
          <StudyReminders />
        </div>
      </div>
    </div>
  );
}
