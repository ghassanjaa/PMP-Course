import React, { useState, useEffect, useCallback } from "react";
import { FLASHCARDS, FLASHCARD_CATEGORIES, QUESTIONS } from "../data/questionBank";

const FULL_SIM_SECTION_SIZE = 60;
const FULL_SIM_TIME_SECONDS = 230 * 60;
const MINI_MOCK_TIME_SECONDS = 90 * 60;

function buildDomainBreakdown(questions, answers) {
  const totals = { people: { correct: 0, total: 0 }, process: { correct: 0, total: 0 }, business: { correct: 0, total: 0 } };

  questions.forEach((question, index) => {
    if (!totals[question.domain]) return;
    totals[question.domain].total += 1;
    if (answers[index] === question.answer) {
      totals[question.domain].correct += 1;
    }
  });

  return Object.fromEntries(
    Object.entries(totals)
      .filter(([, value]) => value.total > 0)
      .map(([domain, value]) => [domain, {
        percent: Math.round((value.correct / value.total) * 100),
        weight: value.total,
      }])
  );
}

function shuffle(items) {
  const copy = [...items];
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [copy[index], copy[swapIndex]] = [copy[swapIndex], copy[index]];
  }
  return copy;
}

function buildFullSimulationQuestions() {
  const pools = {
    people: QUESTIONS.filter((question) => question.domain === "people"),
    process: QUESTIONS.filter((question) => question.domain === "process"),
    business: QUESTIONS.filter((question) => question.domain === "business"),
  };

  const sectionTargets = [
    { people: 25, process: 30, business: 5 },
    { people: 25, process: 30, business: 5 },
    { people: 26, process: 30, business: 4 },
  ];

  return sectionTargets.flatMap((target, sectionIndex) => {
    const sectionQuestions = Object.entries(target).flatMap(([domain, count]) => {
      const source = shuffle(pools[domain]);
      return Array.from({ length: count }, (_, questionIndex) => {
        const baseQuestion = source[questionIndex % source.length];
        return {
          ...baseQuestion,
          examInstanceId: `full-${sectionIndex + 1}-${domain}-${questionIndex + 1}-${baseQuestion.id}`,
          section: sectionIndex + 1,
        };
      });
    });

    return shuffle(sectionQuestions);
  });
}

const DECISION_SCENARIOS = [
  {
    id: "change-control-scope",
    category: "Change Request",
    title: "Unplanned Scope Add-On",
    prompt: "A powerful stakeholder asks you to add a small feature that seems easy and would not immediately break the budget. The team says it can be done quickly. What should you do first?",
    options: [
      "Approve it verbally so the team can move fast",
      "Reject it because any scope increase is bad",
      "Assess impact and route it through formal change control",
      "Ask the team to build it quietly and update documents later",
    ],
    answer: 2,
    explanation: "PMI expects controlled change, not informal scope changes. Even small requests need impact analysis and formal review.",
    takeaway: "Assess first, then use integrated change control.",
  },
  {
    id: "stakeholder-conflict-exec",
    category: "Stakeholder Conflict",
    title: "Supportive Stakeholder Turns Resistant",
    prompt: "A sponsor-level stakeholder who was previously supportive is now challenging the project publicly. What is the best immediate response?",
    options: [
      "Escalate to the PMO before speaking to them",
      "Reduce their visibility into the project",
      "Meet privately, understand the concern, and adjust engagement strategy",
      "Ignore the behavior because they are emotional",
    ],
    answer: 2,
    explanation: "PMI favors proactive stakeholder engagement. Understand the source of resistance before escalating or restricting communication.",
    takeaway: "Re-engage high-power stakeholders directly and intentionally.",
  },
  {
    id: "procurement-risk",
    category: "Procurement",
    title: "Unclear Requirements Contract",
    prompt: "Requirements are not stable and the seller cannot estimate final effort with confidence. Which contract approach best protects the project from the wrong type of commitment?",
    options: [
      "Firm Fixed Price immediately",
      "Cost-reimbursable or carefully managed T&M while scope matures",
      "Any fixed-price contract because sellers prefer it",
      "No contract until all requirements are frozen",
    ],
    answer: 1,
    explanation: "When uncertainty is high, locking into the wrong fixed-price structure can create disputes and risk transfer problems. A more flexible structure fits better until uncertainty reduces.",
    takeaway: "Match contract type to requirement clarity and risk allocation.",
  },
  {
    id: "ethics-gift",
    category: "Ethics",
    title: "Vendor Gift Before Award",
    prompt: "A vendor sends you an expensive gift while they are being considered for award. What should you do?",
    options: [
      "Accept it if you remain objective",
      "Disclose it, decline it, and follow organizational and ethical guidance",
      "Keep it private to avoid drama",
      "Accept it after contract signature only",
    ],
    answer: 1,
    explanation: "PMI ethics require avoiding conflicts of interest and the appearance of impropriety. Disclosure and refusal is the clean path.",
    takeaway: "Ethics and transparency override convenience.",
  },
  {
    id: "escalation-team",
    category: "Escalation",
    title: "Issue Beyond PM Authority",
    prompt: "A regulatory decision is blocking delivery and sits outside your authority and outside the team’s control. What should you do?",
    options: [
      "Wait and hope the issue clears on its own",
      "Escalate through the proper governance path with impact details and response options",
      "Tell the team to work around the regulation",
      "Push the vendor to take responsibility for the decision",
    ],
    answer: 1,
    explanation: "Escalation is appropriate when the issue exceeds project authority. Provide facts, impact, and decision options rather than just forwarding a problem.",
    takeaway: "Escalate with analysis, not with panic.",
  },
];

// ============================================================
// FLASHCARD COMPONENT
// ============================================================
function FlashcardViewer({ state, onUpdateXP }) {
  const [selCategory, setSelCategory] = useState("All");
  const [cardIndex, setCardIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [results, setResults] = useState({}); // id -> "know" | "review"

  const filtered = selCategory === "All" ? FLASHCARDS : FLASHCARDS.filter(f => f.category === selCategory);
  const card = filtered[cardIndex] || filtered[0];
  const known = Object.values(results).filter(v => v === "know").length;
  const reviewed = Object.keys(results).length;

  const next = () => { setCardIndex(i => (i + 1) % filtered.length); setFlipped(false); };
  const prev = () => { setCardIndex(i => (i - 1 + filtered.length) % filtered.length); setFlipped(false); };

  const mark = (val) => {
    setResults(r => ({ ...r, [card.id]: val }));
    if (val === "know") onUpdateXP(5);
    next();
  };

  useEffect(() => { setCardIndex(0); setFlipped(false); }, [selCategory]);

  return (
    <div className="flashcard-section">
      <div className="flashcard-controls">
        <div className="fc-category-row">
          {["All", ...FLASHCARD_CATEGORIES].map(c => (
            <button key={c} className={`fc-cat-btn ${selCategory === c ? "active" : ""}`} onClick={() => setSelCategory(c)}>{c}</button>
          ))}
        </div>
        <div className="fc-stats">
          <span>Card {cardIndex + 1} / {filtered.length}</span>
          <span>✅ Know: {known}</span>
          <span>🔁 Review: {reviewed - known}</span>
        </div>
      </div>

      {card && (
        <div className={`flashcard ${flipped ? "flipped" : ""}`} onClick={() => setFlipped(!flipped)}>
          <div className="fc-inner">
            <div className="fc-front">
              <div className="fc-category-tag">{card.category}</div>
              <div className="fc-question">{card.front}</div>
              <div className="fc-hint">Click to reveal answer</div>
            </div>
            <div className="fc-back">
              <div className="fc-category-tag">{card.category}</div>
              <pre className="fc-answer">{card.back}</pre>
            </div>
          </div>
        </div>
      )}

      <div className="fc-action-row">
        <button className="btn-ghost" onClick={prev}>← Previous</button>
        {flipped && (
          <>
            <button className="btn-danger" onClick={() => mark("review")}>🔁 Need Review</button>
            <button className="btn-success" onClick={() => mark("know")}>✅ I Know This</button>
          </>
        )}
        <button className="btn-ghost" onClick={next}>Next →</button>
      </div>

      {reviewed === filtered.length && (
        <div className="fc-complete">
          🎉 Deck complete! You know {known}/{filtered.length} cards ({Math.round(known/filtered.length*100)}%). Great work!
        </div>
      )}
    </div>
  );
}

// ============================================================
// QUIZ COMPONENT — domain-filtered practice
// ============================================================
function QuizMode({ onUpdateXP, recordQuizResult, recordAssessment, recordQuestionOutcomes }) {
  const [settings, setSettings] = useState({ domain: "all", count: 10, difficulty: "all" });
  const [quiz, setQuiz] = useState(null);
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [answered, setAnswered] = useState(false);
  const [scores, setScores] = useState([]);
  const [outcomes, setOutcomes] = useState([]);
  const [finished, setFinished] = useState(false);
  const [recorded, setRecorded] = useState(false);

  const startQuiz = () => {
    let pool = [...QUESTIONS];
    if (settings.domain !== "all") pool = pool.filter(q => q.domain === settings.domain);
    if (settings.difficulty !== "all") pool = pool.filter(q => q.difficulty === settings.difficulty);
    // Shuffle
    const selected = shuffle(pool).slice(0, Math.min(settings.count, pool.length));
    setQuiz(selected);
    setCurrent(0);
    setSelected(null);
    setAnswered(false);
    setScores([]);
    setOutcomes([]);
    setFinished(false);
    setRecorded(false);
  };

  const handleAnswer = (optIdx) => {
    if (answered) return;
    setSelected(optIdx);
    setAnswered(true);
    const question = quiz[current];
    const correct = optIdx === question.answer;
    setScores(s => [...s, correct]);
    setOutcomes((prev) => [...prev, { question, selectedAnswer: optIdx, isCorrect: correct, source: "practice-quiz" }]);
    if (correct) onUpdateXP(10);
  };

  const nextQuestion = () => {
    if (current + 1 >= quiz.length) {
      setFinished(true);
    } else {
      setCurrent(c => c + 1);
      setSelected(null);
      setAnswered(false);
    }
  };

  useEffect(() => {
    if (!finished || recorded || !quiz?.length) return;

    const correct = scores.filter(Boolean).length;
    const pct = Math.round(correct / quiz.length * 100);
    setRecorded(true);
    recordQuizResult?.(pct === 100);
    recordAssessment?.({
      kind: "practice-quiz",
      label: settings.domain === "all" ? "Practice Quiz — Mixed Domains" : `Practice Quiz — ${settings.domain}`,
      totalQuestions: quiz.length,
      correctAnswers: correct,
      domainScores: buildDomainBreakdown(quiz, Object.fromEntries(outcomes.map((item, index) => [index, item.selectedAnswer]))),
      difficulty: settings.difficulty,
    });
    recordQuestionOutcomes?.(outcomes);
  }, [finished, outcomes, quiz, recordAssessment, recordQuestionOutcomes, recordQuizResult, recorded, scores, settings.difficulty, settings.domain]);

  if (!quiz) {
    return (
      <div className="quiz-setup">
        <h3>⚙️ Quiz Settings</h3>
        <div className="quiz-settings-grid">
          <div className="setting-group">
            <label>Domain</label>
            <select value={settings.domain} onChange={e => setSettings(s => ({ ...s, domain: e.target.value }))}>
              <option value="all">All Domains</option>
              <option value="people">People (42%)</option>
              <option value="process">Process (50%)</option>
              <option value="business">Business Environment (8%)</option>
            </select>
          </div>
          <div className="setting-group">
            <label>Number of Questions</label>
            <select value={settings.count} onChange={e => setSettings(s => ({ ...s, count: parseInt(e.target.value) }))}>
              <option value={5}>5 Questions</option>
              <option value={10}>10 Questions</option>
              <option value={20}>20 Questions</option>
              <option value={40}>40 Questions</option>
              <option value={60}>60 Questions</option>
            </select>
          </div>
          <div className="setting-group">
            <label>Difficulty</label>
            <select value={settings.difficulty} onChange={e => setSettings(s => ({ ...s, difficulty: e.target.value }))}>
              <option value="all">All Levels</option>
              <option value="easy">Easy</option>
              <option value="medium">Medium</option>
              <option value="hard">Hard</option>
            </select>
          </div>
        </div>
        <button className="btn-primary btn-lg" onClick={startQuiz}>🚀 Start Quiz</button>
      </div>
    );
  }

  if (finished) {
    const correct = scores.filter(Boolean).length;
    const pct = Math.round(correct / quiz.length * 100);
    return (
      <div className="quiz-results">
        <div className={`quiz-score-big ${pct >= 70 ? "pass" : "fail"}`}>
          {pct >= 70 ? "🎉" : "📚"} {pct}%
        </div>
        <p>{correct} correct out of {quiz.length} questions</p>
        <p className="quiz-feedback">
          {pct >= 80 ? "Excellent! You're well prepared." :
           pct >= 70 ? "Good work! Keep practicing to solidify your knowledge." :
           pct >= 60 ? "Decent effort. Focus on reviewing the topics you missed." :
           "Keep studying — review the modules for topics you struggled with."}
        </p>
        <div className="quiz-result-actions">
          <button className="btn-primary" onClick={startQuiz}>🔄 Retry Quiz</button>
          <button className="btn-ghost" onClick={() => setQuiz(null)}>⚙️ New Settings</button>
        </div>
      </div>
    );
  }

  const q = quiz[current];
  return (
    <div className="quiz-active">
      <div className="quiz-header">
        <div className="quiz-progress-text">Question {current + 1} / {quiz.length}</div>
        <div className="quiz-domain-tag">{q.domain} | {q.difficulty} | {q.type}</div>
        <div className="quiz-score-tracker">✅ {scores.filter(Boolean).length} correct</div>
      </div>
      <div className="quiz-progress-bar">
        <div style={{ width: `${(current / quiz.length) * 100}%` }}></div>
      </div>
      <div className="quiz-question">
        <p className="question-text">{q.q}</p>
        <div className="quiz-options">
          {q.options.map((opt, i) => {
            let cls = "quiz-option";
            if (answered) {
              if (i === q.answer) cls += " correct";
              else if (i === selected) cls += " incorrect";
            } else if (i === selected) cls += " selected";
            return (
              <button key={i} className={cls} onClick={() => handleAnswer(i)} disabled={answered}>
                <span className="quiz-option-letter">{String.fromCharCode(65 + i)}</span>
                <span>{opt}</span>
              </button>
            );
          })}
        </div>
        {answered && (
          <div className={`quiz-explanation ${selected === q.answer ? "correct-exp" : "incorrect-exp"}`}>
            <strong>{selected === q.answer ? "✅ Correct!" : "❌ Incorrect"}</strong>
            <p>{q.explanation}</p>
          </div>
        )}
        {answered && (
          <button className="btn-primary" onClick={nextQuestion}>
            {current + 1 < quiz.length ? "Next Question →" : "See Results 🎯"}
          </button>
        )}
      </div>
    </div>
  );
}

// ============================================================
// EXAM SIMULATOR
// ============================================================
function MockExam({ onUpdateXP, addExamScore, recordAssessment, recordQuestionOutcomes }) {
  const [examMode, setExamMode] = useState("mini");
  const [started, setStarted] = useState(false);
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [timeLeft, setTimeLeft] = useState(MINI_MOCK_TIME_SECONDS);
  const [currentQ, setCurrentQ] = useState(0);
  const [saved, setSaved] = useState(false);
  const [breakState, setBreakState] = useState(null);
  const [breaksTaken, setBreaksTaken] = useState([]);

  const isFullSimulation = examMode === "full";
  const checkpointIndices = [FULL_SIM_SECTION_SIZE, FULL_SIM_SECTION_SIZE * 2];

  useEffect(() => {
    if (!started || submitted || breakState !== null) return;
    const timer = setInterval(() => {
      setTimeLeft(t => {
        if (t <= 1) { clearInterval(timer); handleSubmit(); return 0; }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [breakState, started, submitted]);

  useEffect(() => {
    if (!started || submitted || !isFullSimulation) return;
    if (!checkpointIndices.includes(currentQ) || breaksTaken.includes(currentQ)) return;
    setBreakState(currentQ);
  }, [breaksTaken, checkpointIndices, currentQ, isFullSimulation, started, submitted]);

  const startExam = () => {
    const pool = isFullSimulation ? buildFullSimulationQuestions() : shuffle(QUESTIONS).slice(0, 60);
    setQuestions(pool);
    setAnswers({});
    setSubmitted(false);
    setTimeLeft(isFullSimulation ? FULL_SIM_TIME_SECONDS : MINI_MOCK_TIME_SECONDS);
    setCurrentQ(0);
    setStarted(true);
    setSaved(false);
    setBreakState(null);
    setBreaksTaken([]);
  };

  const handleSubmit = useCallback(() => {
    setSubmitted(true);
    // XP for completing
    onUpdateXP(50);
  }, [onUpdateXP]);

  useEffect(() => {
    if (submitted && !saved && questions.length > 0) {
      setSaved(true);
      const correct = questions.filter((q, i) => answers[i] === q.answer).length;
      const domainBreakdown = buildDomainBreakdown(questions, answers);
      const elapsedMinutes = Math.round(((isFullSimulation ? FULL_SIM_TIME_SECONDS : MINI_MOCK_TIME_SECONDS) - timeLeft) / 60);
      const benchmarkMet = (correct / questions.length) >= 0.75;
      addExamScore?.({
        name: `${isFullSimulation ? "PMP Full Simulation" : "Timed Mini Mock"} — ${new Date().toLocaleDateString()}`,
        date: new Date().toISOString().split("T")[0],
        people: domainBreakdown.people ? `${domainBreakdown.people.percent}%` : "",
        process: domainBreakdown.process ? `${domainBreakdown.process.percent}%` : "",
        business: domainBreakdown.business ? `${domainBreakdown.business.percent}%` : "",
        total: String(correct),
        maxTotal: questions.length,
        time: String(elapsedMinutes),
        passed: benchmarkMet,
      });
      recordAssessment?.({
        kind: isFullSimulation ? "full-simulation" : "mini-mock",
        label: isFullSimulation ? "PMP Full Simulation" : "Timed Mini Mock",
        totalQuestions: questions.length,
        correctAnswers: correct,
        domainScores: domainBreakdown,
        elapsedMinutes,
        benchmarkMet,
      });
      recordQuestionOutcomes?.(
        questions.map((question, index) => ({
          question,
          selectedAnswer: Number.isInteger(answers[index]) ? answers[index] : null,
          isCorrect: answers[index] === question.answer,
          source: isFullSimulation ? "full-simulation" : "mini-mock",
        }))
      );
    }
  }, [submitted, saved, questions, answers, addExamScore, isFullSimulation, recordAssessment, recordQuestionOutcomes, timeLeft]);

  const formatTime = (s) => `${Math.floor(s/3600).toString().padStart(2,'0')}:${Math.floor((s%3600)/60).toString().padStart(2,'0')}:${(s%60).toString().padStart(2,'0')}`;

  const resumeAfterBreak = () => {
    if (breakState === null) return;
    setBreaksTaken((prev) => [...prev, breakState]);
    setBreakState(null);
  };

  if (!started) {
    return (
      <div className="exam-intro">
        <div className="exam-intro-card">
          <h3>📝 Exam Simulator</h3>
          <div className="exam-mode-switch">
            <button className={`exam-mode-btn ${examMode === "mini" ? "active" : ""}`} onClick={() => setExamMode("mini")}>60Q Timed Mini Mock</button>
            <button className={`exam-mode-btn ${examMode === "full" ? "active" : ""}`} onClick={() => setExamMode("full")}>180Q Full-Length Simulation</button>
          </div>
          <div className="exam-info-grid">
            <div className="exam-info-item"><span>Questions</span><strong>{isFullSimulation ? "180-question simulator" : "60-question sprint"}</strong></div>
            <div className="exam-info-item"><span>Time Limit</span><strong>{isFullSimulation ? "230 min" : "90 min"}</strong></div>
            <div className="exam-info-item"><span>Goal</span><strong>Strong benchmark: 75%+</strong></div>
            <div className="exam-info-item"><span>Breaks</span><strong>{isFullSimulation ? "2 optional pauses after Q60/Q120" : "No break window"}</strong></div>
          </div>
          <p className="exam-intro-note">{isFullSimulation ? "This full-length simulator trains stamina and pacing with the current 60-question bank recycled across three sections. It is the best available exam-length trainer until the question pool expands." : "Use this for timed mixed-domain rehearsal. It is faster than a full simulation but still feeds real domain mastery and pace data into the dashboard."}</p>
          <button className="btn-primary btn-lg" onClick={startExam}>🎯 {isFullSimulation ? "Start Full-Length Simulation" : "Start Timed Mini Mock"}</button>
        </div>
      </div>
    );
  }

  if (breakState !== null) {
    const completedSection = breakState / FULL_SIM_SECTION_SIZE;
    return (
      <div className="exam-intro">
        <div className="exam-intro-card exam-break-card">
          <h3>☕ Optional Break</h3>
          <div className="exam-break-badge">Section {completedSection} complete</div>
          <p className="exam-intro-note">You completed {breakState} questions. The exam timer is paused. Take up to 10 minutes if you want, then resume with Section {completedSection + 1}.</p>
          <button className="btn-primary btn-lg" onClick={resumeAfterBreak}>Continue to Section {completedSection + 1}</button>
        </div>
      </div>
    );
  }

  if (submitted) {
    const correct = questions.filter((q, i) => answers[i] === q.answer).length;
    const pct = Math.round(correct / questions.length * 100);
    const byDomain = { people: {c:0,t:0}, process: {c:0,t:0}, business: {c:0,t:0} };
    const bySection = isFullSimulation ? [1, 2, 3].map((section) => {
      const sectionQuestions = questions.filter((question) => question.section === section);
      const startIndex = (section - 1) * FULL_SIM_SECTION_SIZE;
      const sectionCorrect = sectionQuestions.filter((question, index) => answers[startIndex + index] === question.answer).length;
      return {
        section,
        total: sectionQuestions.length,
        correct: sectionCorrect,
        percent: sectionQuestions.length ? Math.round((sectionCorrect / sectionQuestions.length) * 100) : 0,
      };
    }) : [];

    questions.forEach((q, i) => {
      if (byDomain[q.domain]) {
        byDomain[q.domain].t++;
        if (answers[i] === q.answer) byDomain[q.domain].c++;
      }
    });
    return (
      <div className="exam-results">
        <div className={`exam-score-banner ${pct >= 75 ? "pass" : "fail"}`}>
          <div className="exam-score-pct">{pct}%</div>
          <div className="exam-score-label">{pct >= 75 ? "🎯 Strong Benchmark" : "📚 Needs Improvement"}</div>
          <div className="exam-score-sub">{correct} / {questions.length} correct</div>
        </div>
        {isFullSimulation && (
          <div className="exam-section-breakdown">
            {bySection.map((section) => (
              <div key={section.section} className="exam-domain-stat">
                <div className="ebs-label">SECTION {section.section}</div>
                <div className="ebs-score">{section.percent}%</div>
                <div className="ebs-detail">{section.correct}/{section.total}</div>
              </div>
            ))}
          </div>
        )}
        <div className="exam-domain-breakdown">
          {Object.entries(byDomain).map(([d, v]) => v.t > 0 && (
            <div key={d} className="exam-domain-stat">
              <div className="ebs-label">{d.toUpperCase()}</div>
              <div className="ebs-score">{v.t > 0 ? Math.round(v.c/v.t*100) : 0}%</div>
              <div className="ebs-detail">{v.c}/{v.t}</div>
            </div>
          ))}
        </div>
        <div className="exam-review">
          <h4>Question Review</h4>
          {questions.map((q, i) => {
            const isCorrect = answers[i] === q.answer;
            return (
              <div key={q.examInstanceId || q.id} className={`review-item ${isCorrect ? "correct" : "incorrect"}`}>
                <div className="review-header">
                  <span className="review-num">Q{i+1}</span>
                  <span className={`review-status ${isCorrect ? "correct" : "incorrect"}`}>{isCorrect ? "✅" : "❌"}</span>
                  <span className="review-domain">{q.domain}</span>
                </div>
                <p className="review-question">{q.q}</p>
                <p className="review-answer">Your answer: <strong>{answers[i] !== undefined ? q.options[answers[i]] : "Not answered"}</strong></p>
                {!isCorrect && <p className="review-correct">Correct: <strong>{q.options[q.answer]}</strong></p>}
                <p className="review-exp">{q.explanation}</p>
              </div>
            );
          })}
        </div>
        <button className="btn-primary" onClick={() => setStarted(false)}>Start New Exam</button>
      </div>
    );
  }

  const q = questions[currentQ];
  const unanswered = questions.length - Object.keys(answers).length;
  const currentSection = isFullSimulation ? Math.floor(currentQ / FULL_SIM_SECTION_SIZE) + 1 : 1;
  const recommendedMinutes = isFullSimulation
    ? currentSection * Math.round(230 / 3)
    : Math.round(((currentQ + 1) / questions.length) * 90);
  const elapsedMinutes = Math.round(((isFullSimulation ? FULL_SIM_TIME_SECONDS : MINI_MOCK_TIME_SECONDS) - timeLeft) / 60);
  const paceStatus = elapsedMinutes <= recommendedMinutes ? "On pace" : `${elapsedMinutes - recommendedMinutes} min slow`;

  return (
    <div className="exam-active">
      <div className="exam-topbar">
        <div className={`exam-timer ${timeLeft < 600 ? "urgent" : ""}`}>⏱ {formatTime(timeLeft)}</div>
        <div className="exam-qprogress">Q {currentQ + 1} / {questions.length}</div>
        <div className="exam-qprogress">{isFullSimulation ? `Section ${currentSection}/3` : "Mini Mock"}</div>
        <div className={`exam-pace ${elapsedMinutes <= recommendedMinutes ? "good" : "warn"}`}>{paceStatus}</div>
        <div className="exam-answered">{Object.keys(answers).length} answered | {unanswered} remaining</div>
        <button className="btn-danger" onClick={handleSubmit}>Submit Exam</button>
      </div>

      <div className="exam-question-area">
        <p className="exam-q-domain">{q.domain} | {q.difficulty}</p>
        <p className="exam-q-text">{q.q}</p>
        <div className="exam-options">
          {q.options.map((opt, i) => (
            <button
              key={`${q.examInstanceId || q.id}-${i}`}
              className={`exam-option ${answers[currentQ] === i ? "selected" : ""}`}
              onClick={() => setAnswers(a => ({ ...a, [currentQ]: i }))}
            >
              <span className="exam-option-letter">{String.fromCharCode(65+i)}</span>
              <span>{opt}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="exam-nav">
        <button className="btn-ghost" onClick={() => setCurrentQ(c => Math.max(0, c-1))} disabled={currentQ===0}>← Previous</button>
        <div className="exam-q-nav">
          {questions.map((_,i) => (
            <button
              key={i}
              className={`exam-q-dot ${answers[i] !== undefined ? "answered" : ""} ${i === currentQ ? "active" : ""}`}
              onClick={() => setCurrentQ(i)}
            >{i+1}</button>
          ))}
        </div>
        <button className="btn-ghost" onClick={() => setCurrentQ(c => Math.min(questions.length-1, c+1))} disabled={currentQ===questions.length-1}>Next →</button>
      </div>
    </div>
  );
}

// ============================================================
// SPACED REPETITION
// ============================================================
function SpacedRepetition({ onUpdateXP }) {
  const [deck, setDeck] = useState(() => {
    // Load from localStorage
    try { return JSON.parse(localStorage.getItem("pmp-sr-deck") || "null"); } catch { return null; }
  });
  const [cardIdx, setCardIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const initDeck = () => {
    const d = FLASHCARDS.map(f => ({ id: f.id, nextReview: Date.now(), interval: 1, easeFactor: 2.5, repetitions: 0 }));
    setDeck(d);
    setCardIdx(0);
    localStorage.setItem("pmp-sr-deck", JSON.stringify(d));
  };

  const dueCards = deck ? deck.filter(d => d.nextReview <= Date.now()) : [];
  const currentCard = dueCards[cardIdx];
  const flashcard = currentCard ? FLASHCARDS.find(f => f.id === currentCard.id) : null;

  const rate = (quality) => { // 0-5 SM-2 rating
    if (!currentCard) return;
    let { easeFactor, interval, repetitions } = currentCard;
    if (quality < 3) { repetitions = 0; interval = 1; }
    else {
      if (repetitions === 0) interval = 1;
      else if (repetitions === 1) interval = 6;
      else interval = Math.round(interval * easeFactor);
      repetitions++;
    }
    easeFactor = Math.max(1.3, easeFactor + 0.1 - (5-quality)*(0.08+(5-quality)*0.02));
    const nextReview = Date.now() + interval * 86400000;
    const updated = deck.map(d => d.id === currentCard.id ? { ...d, easeFactor, interval, repetitions, nextReview } : d);
    setDeck(updated);
    localStorage.setItem("pmp-sr-deck", JSON.stringify(updated));
    if (quality >= 3) onUpdateXP(5);
    if (cardIdx < dueCards.length - 1) { setCardIdx(c => c+1); setFlipped(false); }
    else { setCardIdx(0); setFlipped(false); }
  };

  if (!deck) return (
    <div className="sr-intro">
      <h3>🔁 Spaced Repetition System</h3>
      <p>Review cards at optimal intervals based on how well you know each one. Cards you struggle with appear more frequently.</p>
      <button className="btn-primary" onClick={initDeck}>Initialize Spaced Repetition Deck ({FLASHCARDS.length} cards)</button>
    </div>
  );

  if (dueCards.length === 0) return (
    <div className="sr-done">
      <div className="sr-done-icon">🌟</div>
      <h3>All caught up!</h3>
      <p>No cards due for review right now. Come back later — {deck.length} cards scheduled.</p>
      <button className="btn-ghost" onClick={initDeck}>Reset Deck</button>
    </div>
  );

  return (
    <div className="sr-session">
      <div className="sr-header">
        <span>🔁 Spaced Repetition</span>
        <span>{dueCards.length} cards due today</span>
        <span>Card {cardIdx + 1} / {dueCards.length}</span>
      </div>
      {flashcard && (
        <>
          <div className={`flashcard ${flipped ? "flipped" : ""}`} onClick={() => setFlipped(!flipped)}>
            <div className="fc-inner">
              <div className="fc-front">
                <div className="fc-category-tag">{flashcard.category}</div>
                <div className="fc-question">{flashcard.front}</div>
                <div className="fc-hint">Click to reveal answer</div>
              </div>
              <div className="fc-back">
                <div className="fc-category-tag">{flashcard.category}</div>
                <pre className="fc-answer">{flashcard.back}</pre>
              </div>
            </div>
          </div>
          {flipped && (
            <div className="sr-rating-row">
              <p>How well did you know this?</p>
              <div className="sr-buttons">
                <button className="sr-btn sr-0" onClick={() => rate(0)}>0 — Blackout</button>
                <button className="sr-btn sr-1" onClick={() => rate(1)}>1 — Wrong</button>
                <button className="sr-btn sr-2" onClick={() => rate(2)}>2 — Hard</button>
                <button className="sr-btn sr-3" onClick={() => rate(3)}>3 — OK</button>
                <button className="sr-btn sr-4" onClick={() => rate(4)}>4 — Good</button>
                <button className="sr-btn sr-5" onClick={() => rate(5)}>5 — Perfect</button>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}

function DecisionSimulator({ state, onUpdateXP, updateDecisionLab, recordAssessment }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [answered, setAnswered] = useState(false);
  const [results, setResults] = useState([]);
  const [finished, setFinished] = useState(false);
  const scenario = DECISION_SCENARIOS[currentIndex];
  const progress = state.decisionLab || {};

  const restart = () => {
    setCurrentIndex(0);
    setSelected(null);
    setAnswered(false);
    setResults([]);
    setFinished(false);
  };

  const handleAnswer = (index) => {
    if (answered) return;
    setSelected(index);
    setAnswered(true);
    const correct = index === scenario.answer;
    setResults(prev => [...prev, { id: scenario.id, correct }]);
    if (correct) onUpdateXP(15);
  };

  const nextScenario = () => {
    if (currentIndex + 1 >= DECISION_SCENARIOS.length) {
      const correctCount = results.filter(r => r.correct).length;
      const score = Math.round((correctCount / DECISION_SCENARIOS.length) * 100);
      const completedScenarioIds = DECISION_SCENARIOS.map(item => item.id);
      updateDecisionLab({
        attempts: (progress.attempts || 0) + 1,
        lastScore: score,
        bestScore: Math.max(progress.bestScore || 0, score),
        completedScenarioIds,
        lastPlayedAt: new Date().toISOString(),
      });
      recordAssessment?.({
        kind: "decision-simulator",
        label: "PM Decision Simulator",
        totalQuestions: DECISION_SCENARIOS.length,
        correctAnswers: correctCount,
        domainScores: {
          people: { percent: Math.round((results.filter(r => r.correct && ["stakeholder-conflict-exec", "ethics-gift", "escalation-team"].includes(r.id)).length / 3) * 100), weight: 3 },
          process: { percent: Math.round((results.filter(r => r.correct && ["change-control-scope", "procurement-risk", "escalation-team"].includes(r.id)).length / 3) * 100), weight: 3 },
          business: { percent: Math.round((results.filter(r => r.correct && ["ethics-gift"].includes(r.id)).length / 1) * 100), weight: 1 },
        },
      });
      setFinished(true);
      return;
    }
    setCurrentIndex(prev => prev + 1);
    setSelected(null);
    setAnswered(false);
  };

  if (finished) {
    const correctCount = results.filter(r => r.correct).length;
    const score = Math.round((correctCount / DECISION_SCENARIOS.length) * 100);
    return (
      <div className="decision-sim-results">
        <div className={`decision-score ${score >= 80 ? "pass" : score >= 60 ? "warn" : "fail"}`}>{score}%</div>
        <p>You handled {correctCount} of {DECISION_SCENARIOS.length} PM scenarios correctly.</p>
        <p className="help-text">Best score: {Math.max(progress.bestScore || 0, score)}% · Attempts: {(progress.attempts || 0) + 1}</p>
        <div className="decision-result-grid">
          {DECISION_SCENARIOS.map((item, idx) => (
            <div key={item.id} className={`decision-result-card ${results[idx]?.correct ? "correct" : "incorrect"}`}>
              <strong>{item.category}</strong>
              <span>{results[idx]?.correct ? "Correct decision" : "Needs review"}</span>
              <p>{item.takeaway}</p>
            </div>
          ))}
        </div>
        <button className="btn-primary" onClick={restart}>🔄 Replay Simulator</button>
      </div>
    );
  }

  return (
    <div className="decision-sim">
      <div className="decision-sim-header">
        <div>
          <h3>🎯 PM Decision Simulator</h3>
          <p className="help-text">Train PMI-style judgment across change control, conflict, procurement, ethics, and escalation.</p>
        </div>
        <div className="decision-meta">
          <span>{scenario.category}</span>
          <span>Scenario {currentIndex + 1}/{DECISION_SCENARIOS.length}</span>
          <span>Best {progress.bestScore || 0}%</span>
        </div>
      </div>

      <div className="decision-card">
        <div className="decision-title">{scenario.title}</div>
        <p className="decision-prompt">{scenario.prompt}</p>
        <div className="decision-options">
          {scenario.options.map((option, index) => {
            let cls = "decision-option";
            if (answered) {
              if (index === scenario.answer) cls += " correct";
              else if (index === selected) cls += " incorrect";
            } else if (index === selected) {
              cls += " selected";
            }
            return (
              <button key={`${scenario.id}-${index}`} className={cls} onClick={() => handleAnswer(index)} disabled={answered}>
                <span className="decision-letter">{String.fromCharCode(65 + index)}</span>
                <span>{option}</span>
              </button>
            );
          })}
        </div>

        {answered && (
          <div className={`decision-explanation ${selected === scenario.answer ? "correct" : "incorrect"}`}>
            <strong>{selected === scenario.answer ? "✅ Strong PMI decision" : "❌ Better PMI response available"}</strong>
            <p>{scenario.explanation}</p>
            <p><strong>Takeaway:</strong> {scenario.takeaway}</p>
          </div>
        )}

        {answered && (
          <button className="btn-primary" onClick={nextScenario}>
            {currentIndex + 1 === DECISION_SCENARIOS.length ? "See Results 🎯" : "Next Scenario →"}
          </button>
        )}
      </div>
    </div>
  );
}

function MistakeReview({ state, onUpdateXP, recordQuestionOutcomes }) {
  const entries = Object.values(state.missedQuestionBank || {});
  const backlog = entries
    .filter((item) => item.incorrectCount > 0)
    .sort((a, b) => {
      const aPriority = (a.incorrectCount || 0) - (a.correctCount || 0) + (a.lastResult === false ? 2 : 0) - (a.masteryStreak || 0);
      const bPriority = (b.incorrectCount || 0) - (b.correctCount || 0) + (b.lastResult === false ? 2 : 0) - (b.masteryStreak || 0);
      return bPriority - aPriority;
    });

  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    if (index > backlog.length - 1) setIndex(0);
  }, [backlog.length, index]);

  if (backlog.length === 0) {
    return (
      <div className="quiz-results">
        <div className="quiz-score-big pass">✅</div>
        <p>No wrong-answer backlog right now.</p>
        <p className="quiz-feedback">Your recovery queue is clear. Keep practicing to maintain retention.</p>
      </div>
    );
  }

  const item = backlog[index];
  const question = {
    id: item.questionId,
    q: item.q,
    options: item.options || [],
    answer: item.answer,
    explanation: item.explanation,
    domain: item.domain,
    difficulty: item.difficulty,
    type: item.type,
  };

  const reviewPct = Math.round((item.correctCount || 0) / Math.max(1, item.attempts || 1) * 100);

  return (
    <div className="quiz-active">
      <div className="quiz-header">
        <div className="quiz-progress-text">Recovery card {index + 1} / {backlog.length}</div>
        <div className="quiz-domain-tag">{question.domain} | {question.difficulty} | mastery streak {item.masteryStreak || 0}</div>
        <div className="quiz-score-tracker">History {reviewPct}% correct</div>
      </div>

      <div className="quiz-question">
        <p className="question-text">{question.q}</p>
        <div className="quiz-options">
          {question.options.map((opt, i) => {
            let cls = "quiz-option";
            if (checked) {
              if (i === question.answer) cls += " correct";
              else if (i === selected) cls += " incorrect";
            } else if (i === selected) {
              cls += " selected";
            }
            return (
              <button key={`${question.id}-${i}`} className={cls} onClick={() => !checked && setSelected(i)} disabled={checked}>
                <span className="quiz-option-letter">{String.fromCharCode(65 + i)}</span>
                <span>{opt}</span>
              </button>
            );
          })}
        </div>

        {!checked ? (
          <button className="btn-primary" disabled={selected === null} onClick={() => setChecked(true)}>Check Answer</button>
        ) : (
          <>
            <div className={`quiz-explanation ${selected === question.answer ? "correct-exp" : "incorrect-exp"}`}>
              <strong>{selected === question.answer ? "✅ Recovered" : "❌ Still weak"}</strong>
              <p>{question.explanation}</p>
            </div>
            <div className="quiz-result-actions">
              <button
                className="btn-primary"
                onClick={() => {
                  const isCorrect = selected === question.answer;
                  recordQuestionOutcomes?.([{ question, selectedAnswer: selected, isCorrect, source: "error-review" }]);
                  if (isCorrect) onUpdateXP(8);
                  setSelected(null);
                  setChecked(false);
                  setIndex((prev) => (prev + 1) % backlog.length);
                }}
              >
                Next Recovery Card →
              </button>
              <button className="btn-ghost" onClick={() => {
                setSelected(null);
                setChecked(false);
                setIndex((prev) => (prev + 1) % backlog.length);
              }}>Skip</button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

// ============================================================
// MAIN PRACTICE PANEL
// ============================================================
export default function PracticePanel({ state, onUpdateXP, addExamScore, recordQuizResult, updateDecisionLab, recordAssessment, recordQuestionOutcomes }) {
  const [subTab, setSubTab] = useState("flashcards");

  const SUB_TABS = [
    { key: "flashcards", label: "🃏 Flashcards" },
    { key: "quiz", label: "🧪 Quiz" },
    { key: "recovery", label: "🛠️ Recovery" },
    { key: "decisions", label: "🎯 PM Decisions" },
    { key: "mock", label: "📝 Mock Exam" },
    { key: "sr", label: "🔁 Spaced Rep." },
  ];

  return (
    <div className="panel">
      <h2>🧪 Practice & Assessment</h2>
      <div className="sub-tab-row">
        {SUB_TABS.map(t => (
          <button key={t.key} className={`sub-tab-btn ${subTab === t.key ? "active" : ""}`} onClick={() => setSubTab(t.key)}>
            {t.label}
          </button>
        ))}
      </div>

      {subTab === "flashcards" && <FlashcardViewer state={state} onUpdateXP={onUpdateXP} />}
      {subTab === "quiz" && <QuizMode onUpdateXP={onUpdateXP} recordQuizResult={recordQuizResult} recordAssessment={recordAssessment} recordQuestionOutcomes={recordQuestionOutcomes} />}
      {subTab === "recovery" && <MistakeReview state={state} onUpdateXP={onUpdateXP} recordQuestionOutcomes={recordQuestionOutcomes} />}
      {subTab === "decisions" && <DecisionSimulator state={state} onUpdateXP={onUpdateXP} updateDecisionLab={updateDecisionLab} recordAssessment={recordAssessment} />}
      {subTab === "mock" && <MockExam onUpdateXP={onUpdateXP} addExamScore={addExamScore} recordAssessment={recordAssessment} recordQuestionOutcomes={recordQuestionOutcomes} />}
      {subTab === "sr" && <SpacedRepetition onUpdateXP={onUpdateXP} />}
    </div>
  );
}
