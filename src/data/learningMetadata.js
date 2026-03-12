export const LEARNING_METADATA = {
  1: { wordCount: 2081, estimatedMinutes: 11, pmTools: ["Project vs operations test", "TUP memory frame", "Deliverable identification", "Portfolio-program-project hierarchy"] },
  2: { wordCount: 2618, estimatedMinutes: 14, pmTools: ["Triple constraint thinking", "PM role framing", "Knowledge area map", "Value-delivery mindset"] },
  3: { wordCount: 2797, estimatedMinutes: 14, pmTools: ["Process-group map", "Phase-gate decision making", "Rolling-wave planning", "Lifecycle tailoring"] },
  4: { wordCount: 2934, estimatedMinutes: 15, pmTools: ["RACI charting", "Stakeholder role mapping", "Org-structure analysis", "Authority escalation logic"] },
  5: { wordCount: 2733, estimatedMinutes: 14, pmTools: ["PMBOK 7 principles", "Performance domains", "PMP exam structure", "Study strategy setup"] },
  6: { wordCount: 2213, estimatedMinutes: 12, pmTools: ["Project charter", "Integrated change control", "Assumption log", "Lessons learned register"] },
  7: { wordCount: 2419, estimatedMinutes: 13, pmTools: ["WBS and WBS dictionary", "Scope baseline", "RTM", "Scope validation vs control"] },
  8: { wordCount: 2217, estimatedMinutes: 12, pmTools: ["Network diagrams", "Critical path", "PERT estimation", "Crashing vs fast tracking"] },
  9: { wordCount: 2294, estimatedMinutes: 12, pmTools: ["EVM formulas", "Reserve analysis", "Forecasting EAC/ETC/VAC", "TCPI interpretation"] },
  10: { wordCount: 3270, estimatedMinutes: 17, pmTools: ["Cost of quality", "Control charts", "DOE", "Seven basic quality tools"] },
  11: { wordCount: 3277, estimatedMinutes: 17, pmTools: ["RACI matrix", "Conflict resolution", "Team charter", "Motivation and power models"] },
  12: { wordCount: 2925, estimatedMinutes: 15, pmTools: ["Communications channels formula", "Meeting management", "Active listening", "Cross-cultural communication"] },
  13: { wordCount: 1961, estimatedMinutes: 10, pmTools: ["Risk register", "Probability-impact matrix", "EMV", "Threat and opportunity responses"] },
  14: { wordCount: 3060, estimatedMinutes: 16, pmTools: ["Contract selection", "PTA formula", "Bid conference", "Claims administration"] },
  15: { wordCount: 2917, estimatedMinutes: 15, pmTools: ["Stakeholder register", "Power-interest grid", "Salience model", "Engagement assessment matrix"] },
  16: { wordCount: 2239, estimatedMinutes: 12, pmTools: ["Scrum framework", "Kanban WIP limits", "Agile ceremonies", "Velocity and burndown"] },
  17: { wordCount: 3370, estimatedMinutes: 17, pmTools: ["Stacey matrix", "Cynefin framework", "PI planning", "ADKAR and change adoption"] },
  18: { wordCount: 2492, estimatedMinutes: 13, pmTools: ["Situational leadership", "Thomas-Kilmann conflict model", "Emotional intelligence", "Power and influence mapping"] },
  19: { wordCount: 2131, estimatedMinutes: 11, pmTools: ["Business case", "Benefits management plan", "NPV/IRR/BCR", "PESTLE and change management"] },
  20: { wordCount: 2286, estimatedMinutes: 12, pmTools: ["PMI Code of Ethics", "Conflict-of-interest handling", "Ethical escalation", "Responsibility-fairness-honesty-respect"] },
  21: { wordCount: 2502, estimatedMinutes: 13, pmTools: ["Time-boxing strategy", "PMI-isms", "Brain-dump formulas", "Question triage technique"] },
  22: { wordCount: 7139, estimatedMinutes: 36, pmTools: ["People-domain practice set", "Scenario analysis", "Explanation review", "Weak-area remediation"] },
  23: { wordCount: 6301, estimatedMinutes: 32, pmTools: ["Process-domain practice set", "Formula and process application", "Explanation review", "Weak-area remediation"] },
  24: { wordCount: 6093, estimatedMinutes: 31, pmTools: ["Business environment drills", "Mini mock exam", "Cross-domain review", "Exam pacing practice"] },
  25: { wordCount: 2366, estimatedMinutes: 12, pmTools: ["Final review checklist", "Exam-day playbook", "Formula refresh", "Confidence and readiness checks"] },
};

export function getModuleMetadata(moduleId) {
  return LEARNING_METADATA[moduleId] || { wordCount: 0, estimatedMinutes: 1, pmTools: [] };
}