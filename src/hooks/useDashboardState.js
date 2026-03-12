import { useState, useEffect, useCallback } from "react";
import { INITIAL_STATE, MODULES } from "../data/modules";

const STORAGE_KEY = "pmp-dashboard-state";

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function normalizeDomainScores(domainScores = {}) {
  return ["people", "process", "business"].reduce((acc, domain) => {
    const raw = domainScores[domain];
    if (!raw) return acc;

    const percent = clamp(Number(raw.percent) || 0, 0, 100);
    const weight = Math.max(1, Number(raw.weight) || 1);
    acc[domain] = { percent, weight };
    return acc;
  }, {});
}

function computeDomainMastery(nextState) {
  const buckets = {
    people: { weightedScore: 0, totalWeight: 0 },
    process: { weightedScore: 0, totalWeight: 0 },
    business: { weightedScore: 0, totalWeight: 0 },
  };

  (nextState.practiceHistory || []).forEach((entry) => {
    Object.entries(normalizeDomainScores(entry.domainScores)).forEach(([domain, values]) => {
      buckets[domain].weightedScore += values.percent * values.weight;
      buckets[domain].totalWeight += values.weight;
    });
  });

  MODULES.forEach((module) => {
    const moduleState = nextState.modules?.[module.id];
    const lessonScore = Number(moduleState?.lastQuizScore);
    if (!Number.isFinite(lessonScore)) return;

    module.domain.forEach((domain) => {
      if (!buckets[domain]) return;
      buckets[domain].weightedScore += clamp(lessonScore, 0, 100) * 1.5;
      buckets[domain].totalWeight += 1.5;
    });
  });

  return Object.fromEntries(
    Object.entries(buckets).map(([domain, bucket]) => {
      const value = bucket.totalWeight > 0 ? Math.round((bucket.weightedScore / bucket.totalWeight) / 10) : 0;
      return [domain, clamp(value, 0, 10)];
    })
  );
}

export function useDashboardState() {
  const [state, setState] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        // Migrate old darkMode field to lightMode
        if ('darkMode' in parsed && !('lightMode' in parsed)) {
          parsed.lightMode = parsed.darkMode;
          delete parsed.darkMode;
        }
        return { ...INITIAL_STATE, ...parsed };
      }
    } catch (e) { /* ignore */ }
    return INITIAL_STATE;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) { /* ignore */ }
  }, [state]);

  const updateModule = useCallback((moduleId, updates) => {
    setState(prev => ({
      ...prev,
      modules: { ...prev.modules, [moduleId]: { ...prev.modules[moduleId], ...updates } },
    }));
  }, []);

  const toggleChecklist = useCallback((moduleId, checkIndex) => {
    setState(prev => {
      const mod = prev.modules[moduleId];
      return {
        ...prev,
        modules: {
          ...prev.modules,
          [moduleId]: {
            ...mod,
            checklist: { ...mod.checklist, [checkIndex]: !mod.checklist[checkIndex] },
          },
        },
      };
    });
  }, []);

  const updateDomainMastery = useCallback((domain, value) => {
    setState(prev => ({
      ...prev,
      domainMastery: { ...prev.domainMastery, [domain]: Math.min(10, Math.max(0, value)) },
    }));
  }, []);

  const updateExamScore = useCallback((index, updates) => {
    setState(prev => {
      const scores = [...prev.examScores];
      scores[index] = { ...scores[index], ...updates };
      return { ...prev, examScores: scores };
    });
  }, []);

  const updateFormula = useCallback((category, key, updates) => {
    setState(prev => ({
      ...prev,
      formulas: {
        ...prev.formulas,
        [category]: {
          ...prev.formulas[category],
          [key]: { ...prev.formulas[category][key], ...updates },
        },
      },
    }));
  }, []);

  const updateConcept = useCallback((index, updates) => {
    setState(prev => ({
      ...prev,
      concepts: { ...prev.concepts, [index]: { ...prev.concepts[index], ...updates } },
    }));
  }, []);

  const updateKnowledgeArea = useCallback((index, updates) => {
    setState(prev => ({
      ...prev,
      knowledgeAreas: { ...prev.knowledgeAreas, [index]: { ...prev.knowledgeAreas[index], ...updates } },
    }));
  }, []);

  const updateWeeklyPlan = useCallback((weekIndex, updates) => {
    setState(prev => {
      const plan = [...prev.weeklyPlan];
      plan[weekIndex] = { ...plan[weekIndex], ...updates };
      return { ...prev, weeklyPlan: plan };
    });
  }, []);

  const addStudyLog = useCallback((entry) => {
    setState(prev => ({ ...prev, studyLog: [...prev.studyLog, { ...entry, id: Date.now() }] }));
  }, []);

  const removeStudyLog = useCallback((id) => {
    setState(prev => ({ ...prev, studyLog: prev.studyLog.filter(e => e.id !== id) }));
  }, []);

  const updateJournal = useCallback((weekIndex, updates) => {
    setState(prev => {
      const journal = [...prev.journal];
      journal[weekIndex] = { ...journal[weekIndex], ...updates };
      return { ...prev, journal };
    });
  }, []);

  const updateExamDay = useCallback((updates) => {
    setState(prev => ({ ...prev, examDay: { ...prev.examDay, ...updates } }));
  }, []);

  const toggleAchievement = useCallback((id) => {
    setState(prev => ({
      ...prev,
      achievements: { ...prev.achievements, [id]: !prev.achievements[id] },
    }));
  }, []);

  const setActiveTab = useCallback((tab) => {
    setState(prev => ({ ...prev, activeTab: tab }));
  }, []);

  const resetAll = useCallback(() => {
    setState(INITIAL_STATE);
    localStorage.removeItem(STORAGE_KEY);
  }, []);

  const updateXP = useCallback((amount) => {
    setState(prev => ({ ...prev, xp: (prev.xp || 0) + amount }));
  }, []);

  const toggleLightMode = useCallback(() => {
    setState(prev => ({ ...prev, lightMode: !prev.lightMode }));
  }, []);

  const addExamScore = useCallback((exam) => {
    setState(prev => ({
      ...prev,
      examScores: [...prev.examScores, { ...exam, id: Date.now() }]
    }));
  }, []);

  const updateReadinessCheck = useCallback((key) => {
    setState(prev => ({
      ...prev,
      readinessChecks: { ...(prev.readinessChecks || {}), [key]: !(prev.readinessChecks?.[key]) }
    }));
  }, []);

  const updatePomodoroSettings = useCallback((updates) => {
    setState(prev => ({
      ...prev,
      pomodoroSettings: { ...(prev.pomodoroSettings || {}), ...updates }
    }));
  }, []);

  const incrementPomodoroSessions = useCallback(() => {
    setState(prev => ({ ...prev, pomodoroSessions: (prev.pomodoroSessions || 0) + 1 }));
  }, []);

  const recordQuizResult = useCallback((isPerfect) => {
    setState(prev => ({
      ...prev,
      quizzesCompleted: (prev.quizzesCompleted || 0) + 1,
      ...(isPerfect ? { perfectQuizzes: (prev.perfectQuizzes || 0) + 1 } : {}),
    }));
  }, []);

  const incrementDailyChallenge = useCallback(() => {
    setState(prev => ({ ...prev, dailyChallengesCompleted: (prev.dailyChallengesCompleted || 0) + 1 }));
  }, []);

  const updateDecisionLab = useCallback((updates) => {
    setState(prev => ({
      ...prev,
      decisionLab: { ...(prev.decisionLab || {}), ...updates },
    }));
  }, []);

  const recordAssessment = useCallback((assessment) => {
    setState(prev => {
      const entry = {
        id: Date.now(),
        completedAt: new Date().toISOString(),
        ...assessment,
        domainScores: normalizeDomainScores(assessment?.domainScores),
      };

      const nextState = {
        ...prev,
        practiceHistory: [...(prev.practiceHistory || []), entry],
      };

      return {
        ...nextState,
        domainMastery: computeDomainMastery(nextState),
      };
    });
  }, []);

  const recordQuestionOutcomes = useCallback((outcomes = []) => {
    if (!Array.isArray(outcomes) || outcomes.length === 0) return;

    setState(prev => {
      const nextBank = { ...(prev.missedQuestionBank || {}) };

      outcomes.forEach((outcome) => {
        const question = outcome?.question;
        const questionId = question?.id;
        if (!questionId) return;

        const existing = nextBank[questionId] || {
          questionId,
          q: question.q,
          options: question.options,
          answer: question.answer,
          explanation: question.explanation,
          domain: question.domain,
          difficulty: question.difficulty,
          type: question.type,
          attempts: 0,
          incorrectCount: 0,
          correctCount: 0,
          lastResult: null,
          masteryStreak: 0,
          sources: {},
          lastSeenAt: "",
          lastWrongAt: "",
        };

        const isCorrect = !!outcome.isCorrect;
        const sourceKey = outcome.source || "practice";
        const nextSources = {
          ...(existing.sources || {}),
          [sourceKey]: ((existing.sources || {})[sourceKey] || 0) + 1,
        };

        nextBank[questionId] = {
          ...existing,
          attempts: (existing.attempts || 0) + 1,
          incorrectCount: (existing.incorrectCount || 0) + (isCorrect ? 0 : 1),
          correctCount: (existing.correctCount || 0) + (isCorrect ? 1 : 0),
          lastResult: isCorrect,
          masteryStreak: isCorrect ? (existing.masteryStreak || 0) + 1 : 0,
          lastSeenAt: new Date().toISOString(),
          lastWrongAt: isCorrect ? existing.lastWrongAt || "" : new Date().toISOString(),
          selectedAnswer: Number.isInteger(outcome.selectedAnswer) ? outcome.selectedAnswer : null,
          sources: nextSources,
        };
      });

      return {
        ...prev,
        missedQuestionBank: nextBank,
      };
    });
  }, []);

  const unlockAchievement = useCallback((id) => {
    setState(prev => ({
      ...prev,
      achievements: { ...prev.achievements, [id]: true }
    }));
  }, []);

  const toggleBookmark = useCallback((moduleId) => {
    setState(prev => ({
      ...prev,
      bookmarks: { ...prev.bookmarks, [moduleId]: !prev.bookmarks?.[moduleId] },
    }));
  }, []);

  return {
    state,
    setState,
    updateModule,
    toggleChecklist,
    updateDomainMastery,
    updateExamScore,
    updateFormula,
    updateConcept,
    updateKnowledgeArea,
    updateWeeklyPlan,
    addStudyLog,
    removeStudyLog,
    updateJournal,
    updateExamDay,
    toggleAchievement,
    setActiveTab,
    resetAll,
    updateXP,
    toggleLightMode,
    toggleBookmark,
    addExamScore,
    updateReadinessCheck,
    updatePomodoroSettings,
    incrementPomodoroSessions,
    recordQuizResult,
    incrementDailyChallenge,
    updateDecisionLab,
    recordAssessment,
    recordQuestionOutcomes,
    unlockAchievement,
  };
}
