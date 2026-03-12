import React, { useEffect, useState } from "react";
import { useDashboardState } from "./hooks/useDashboardState";
import { MODULES, EVM_FORMULAS, OTHER_FORMULAS } from "./data/modules";
import LandingPage from "./components/LandingPage";
import OverviewPanel from "./components/OverviewPanel";
import ModulesPanel from "./components/ModulesPanel";
import ExamScoresPanel from "./components/ExamScoresPanel";
import FormulasPanel from "./components/FormulasPanel";
import StudyPlannerPanel from "./components/StudyPlannerPanel";
import ReadinessPanel from "./components/ReadinessPanel";
import LearnPanel from "./components/LearnPanel";
import PracticePanel from "./components/PracticePanel";
import ReferencePanel from "./components/ReferencePanel";
import AnalyticsPanel from "./components/AnalyticsPanel";
import ProductivityPanel from "./components/ProductivityPanel";
import GamificationPanel from "./components/GamificationPanel";
import SettingsPanel from "./components/SettingsPanel";
import "./App.css";

const TABS = [
  { key: "overview",      label: "📈 Overview",      icon: "📈" },
  { key: "learn",         label: "📖 Learn",          icon: "📖" },
  { key: "modules",       label: "📚 Modules",        icon: "📚" },
  { key: "practice",      label: "🧪 Practice",       icon: "🧪" },
  { key: "reference",     label: "🔍 Reference",      icon: "🔍" },
  { key: "exams",         label: "📝 Exams",          icon: "📝" },
  { key: "formulas",      label: "🧠 Formulas",       icon: "🧠" },
  { key: "analytics",     label: "📊 Analytics",      icon: "📊" },
  { key: "productivity",  label: "⚡ Tools",           icon: "⚡" },
  { key: "gamification",  label: "🎮 Gamification",   icon: "🎮" },
  { key: "planner",       label: "🗓️ Planner",        icon: "🗓️" },
  { key: "readiness",     label: "✅ Readiness",      icon: "✅" },
  { key: "settings",      label: "⚙️ Settings",       icon: "⚙️" },
];

export default function App() {
  const [showLanding, setShowLanding] = useState(() => {
    // Only skip landing if user has explicitly clicked "Enter Dashboard" before
    try {
      return localStorage.getItem("pmp-entered-dashboard") !== "1";
    } catch (e) {}
    return true;
  });

  const handleEnterDashboard = () => {
    try { localStorage.setItem("pmp-entered-dashboard", "1"); } catch (e) {}
    setShowLanding(false);
  };

  const {
    state, setState, updateModule, toggleChecklist, updateDomainMastery,
    updateExamScore, updateFormula, updateConcept, updateKnowledgeArea,
    updateWeeklyPlan, addStudyLog, removeStudyLog, updateJournal,
    updateExamDay, toggleAchievement, setActiveTab, resetAll,
    updateXP, toggleLightMode, toggleBookmark,
    addExamScore, updateReadinessCheck, updatePomodoroSettings,
    incrementPomodoroSessions, recordQuizResult, incrementDailyChallenge,
    updateDecisionLab, recordAssessment, recordQuestionOutcomes,
    unlockAchievement,
  } = useDashboardState();

  const activeTab = state.activeTab || "overview";

  // Apply theme on mount and when lightMode changes
  useEffect(() => {
    const theme = state.lightMode ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("pmp-theme", theme);
  }, [state.lightMode]);

  // Global keyboard shortcuts (tab switching by number)
  useEffect(() => {
    const handler = (e) => {
      if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA" || e.target.tagName === "SELECT") return;
      if (e.key === '0') { setActiveTab(TABS[9].key); }
      else {
        const num = parseInt(e.key);
        if (!isNaN(num) && num >= 1 && num <= 9) {
          setActiveTab(TABS[num - 1].key);
        }
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [setActiveTab]);

  // Auto-unlock achievements based on current state
  useEffect(() => {
    const a = state.achievements || {};
    const unlock = (id, cond) => { if (!a[id] && cond) unlockAchievement(id); };

    const completedCount = MODULES.filter(m => state.modules[m.id]?.status === "completed").length;
    const studyLog = state.studyLog || [];
    const totalHours = studyLog.reduce((s, l) => s + (parseFloat(l.hours) || 0), 0);

    // Module-based
    unlock("first_step", state.modules[1]?.status === "completed");
    unlock("foundation", MODULES.filter(m => m.stage === 1).every(m => state.modules[m.id]?.status === "completed"));
    unlock("knowledge", MODULES.filter(m => m.stage === 2).every(m => state.modules[m.id]?.status === "completed"));
    unlock("advanced", MODULES.filter(m => m.stage === 3).every(m => state.modules[m.id]?.status === "completed"));
    unlock("halfway", completedCount >= 13);
    unlock("all_modules", completedCount >= 25);

    // Study log based
    unlock("data_driven", studyLog.length >= 10);
    unlock("100h", totalHours >= 100);

    // Formula mastery
    unlock("evm_master", EVM_FORMULAS.every(f => (state.formulas?.evm?.[f.key]?.confidence || 0) >= 3));
    unlock("formula_genius",
      EVM_FORMULAS.every(f => (state.formulas?.evm?.[f.key]?.confidence || 0) >= 3) &&
      OTHER_FORMULAS.every(f => (state.formulas?.other?.[f.key]?.confidence || 0) >= 3)
    );

    // Exam scores
    unlock("sharpshooter", state.examScores.some(e => e.total && (parseInt(e.total) / e.maxTotal) >= 0.8));
    unlock("mock_champ", state.examScores.slice(4).some(e => e.total && (parseInt(e.total) / e.maxTotal) >= 0.75));

    // Streak based
    const dates = [...new Set(studyLog.map(l => l.date).filter(Boolean))].sort();
    let streak = 0;
    const checkDate = new Date();
    while (true) {
      const ds = checkDate.toISOString().split("T")[0];
      if (dates.includes(ds)) { streak++; checkDate.setDate(checkDate.getDate() - 1); }
      else break;
    }
    unlock("streak_3", streak >= 3);
    unlock("streak_7", streak >= 7);
    unlock("streak_14", streak >= 14);
    unlock("streak_30", streak >= 30);

    // Counter-based
    unlock("pomodoro_5", (state.pomodoroSessions || 0) >= 5);
    unlock("daily_challenge", (state.dailyChallengesCompleted || 0) >= 7);
    unlock("first_quiz", (state.quizzesCompleted || 0) >= 1);
    unlock("perfect_quiz", (state.perfectQuizzes || 0) >= 1);
  }, [state, unlockAchievement]);

  if (showLanding) {
    return <LandingPage onEnter={handleEnterDashboard} />;
  }

  return (
    <div className={`app ${state.lightMode ? "light-mode" : ""}`}>
      <header className="app-header">
        <div className="header-left">
          <h1>📊 PMP Dashboard</h1>
          <span className="header-sub">Learning Progress & Study Command Center</span>
        </div>
        <div className="header-right">
          <button className="btn-ghost" title="Toggle light/dark mode" onClick={toggleLightMode}>
            {state.lightMode ? "🌙" : "☀️"}
          </button>
          <button className="btn-ghost" onClick={() => setActiveTab("settings")}>⚙️</button>
        </div>
      </header>

      <nav className="tab-nav">
        {TABS.map((t, i) => (
          <button
            key={t.key}
            className={`tab-btn ${activeTab === t.key ? "active" : ""}`}
            onClick={() => setActiveTab(t.key)}
            title={i < 10 ? `Press ${i === 9 ? '0' : i + 1} to switch` : undefined}
          >
            <span className="tab-icon">{t.icon}</span>
            <span className="tab-label">{t.label.split(" ").slice(1).join(" ")}</span>
          </button>
        ))}
      </nav>

      <main className="main-content">
        {activeTab === "overview"     && <OverviewPanel state={state} updateDomainMastery={updateDomainMastery} />}
        {activeTab === "learn"        && <LearnPanel state={state} setActiveTab={setActiveTab} updateModule={updateModule} toggleChecklist={toggleChecklist} toggleBookmark={toggleBookmark} recordAssessment={recordAssessment} />}
        {activeTab === "modules"      && <ModulesPanel state={state} updateModule={updateModule} toggleChecklist={toggleChecklist} setActiveTab={setActiveTab} />}
        {activeTab === "practice"     && <PracticePanel state={state} onUpdateXP={updateXP} addExamScore={addExamScore} recordQuizResult={recordQuizResult} updateDecisionLab={updateDecisionLab} recordAssessment={recordAssessment} recordQuestionOutcomes={recordQuestionOutcomes} />}
        {activeTab === "reference"    && <ReferencePanel />}
        {activeTab === "exams"        && <ExamScoresPanel state={state} updateExamScore={updateExamScore} addExamScore={addExamScore} />}
        {activeTab === "formulas"     && <FormulasPanel state={state} updateFormula={updateFormula} updateConcept={updateConcept} updateKnowledgeArea={updateKnowledgeArea} />}
        {activeTab === "analytics"    && <AnalyticsPanel state={state} />}
        {activeTab === "productivity" && <ProductivityPanel state={state} addStudyLog={addStudyLog} updateExamDay={updateExamDay} updatePomodoroSettings={updatePomodoroSettings} incrementPomodoroSessions={incrementPomodoroSessions} />}
        {activeTab === "gamification" && <GamificationPanel state={state} toggleAchievement={toggleAchievement} updateXP={updateXP} incrementDailyChallenge={incrementDailyChallenge} />}
        {activeTab === "planner"      && <StudyPlannerPanel state={state} updateWeeklyPlan={updateWeeklyPlan} addStudyLog={addStudyLog} removeStudyLog={removeStudyLog} updateJournal={updateJournal} />}
        {activeTab === "readiness"    && <ReadinessPanel state={state} toggleAchievement={toggleAchievement} updateExamDay={updateExamDay} updateReadinessCheck={updateReadinessCheck} />}
        {activeTab === "settings"     && <SettingsPanel state={state} resetAll={resetAll} setState={setState} toggleLightMode={toggleLightMode} />}
      </main>

      <footer className="app-footer">
        <p>PMP Learning Program Dashboard — All progress saved locally in your browser</p>
      </footer>
    </div>
  );
}
