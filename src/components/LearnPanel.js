import React, { useState, useEffect, useCallback, useMemo, useRef } from "react";
import { marked } from "marked";
import { MODULES, STAGES } from "../data/modules";
import { getModuleMetadata } from "../data/learningMetadata";
import { QUESTIONS } from "../data/questionBank";

function getContentUrl(mod) {
  const stageMap = { 1: "content-stage-1", 2: "content-stage-2", 3: "content-stage-3", 4: "content-stage-4" };
  const dir = stageMap[mod.stage];
  const filename = mod.file.split("/").pop();
  return `${process.env.PUBLIC_URL}/${dir}/${filename}`;
}

marked.setOptions({ breaks: true, gfm: true });

function estimateReadingTime(text) {
  const words = text ? text.trim().split(/\s+/).length : 0;
  return Math.max(1, Math.ceil(words / 200));
}

function slugifyHeading(text) {
  return text
    .toLowerCase()
    .replace(/<[^>]+>/g, "")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

function extractHeadings(markdown) {
  return (markdown || "")
    .split("\n")
    .filter(line => /^#{2,3}\s+/.test(line))
    .map(line => {
      const level = line.match(/^#+/)[0].length;
      const title = line.replace(/^#{2,3}\s+/, "").trim();
      return { level, title, id: slugifyHeading(title) };
    });
}

function checklistProgress(checklist = {}) {
  const values = Object.values(checklist);
  const done = values.filter(Boolean).length;
  return { done, total: values.length, pct: values.length ? Math.round((done / values.length) * 100) : 0 };
}

function buildLessonQuiz(module, moduleState) {
  const direct = QUESTIONS.filter(question => question.module === module.id);
  const domainFallback = QUESTIONS.filter(question => module.domain.includes(question.domain) && question.module !== module.id);
  const priorBest = moduleState?.quizBestScore || 0;
  const preferredDifficulty = priorBest >= 80 ? ["hard", "medium", "easy"] : priorBest >= 50 ? ["medium", "easy", "hard"] : ["easy", "medium", "hard"];

  const sortQuestions = (items) => {
    return [...items].sort((a, b) => {
      const difficultyDelta = preferredDifficulty.indexOf(a.difficulty) - preferredDifficulty.indexOf(b.difficulty);
      if (difficultyDelta !== 0) return difficultyDelta;
      if (a.type === "scenario" && b.type !== "scenario") return -1;
      if (a.type !== "scenario" && b.type === "scenario") return 1;
      return a.id - b.id;
    });
  };

  const selected = [];
  for (const question of sortQuestions(direct)) {
    if (!selected.some(item => item.id === question.id)) selected.push(question);
    if (selected.length === 3) return selected;
  }
  for (const question of sortQuestions(domainFallback)) {
    if (!selected.some(item => item.id === question.id)) selected.push(question);
    if (selected.length === 3) return selected;
  }
  return selected;
}

function LessonMiniQuiz({ module, moduleState, onSaveResult, onOpenPractice }) {
  const questions = useMemo(() => buildLessonQuiz(module, moduleState), [module, moduleState]);
  const [started, setStarted] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [checked, setChecked] = useState(false);
  const [results, setResults] = useState([]);

  useEffect(() => {
    setStarted(false);
    setCurrentIndex(0);
    setSelectedAnswer(null);
    setChecked(false);
    setResults([]);
  }, [module.id]);

  if (questions.length === 0) {
    return (
      <div className="lesson-quiz-empty">
        <p>No lesson quiz is available for this module yet.</p>
        <button className="btn-ghost btn-sm" onClick={onOpenPractice}>Open Practice Tab</button>
      </div>
    );
  }

  if (!started) {
    return (
      <div className="lesson-quiz-start">
        <p>Check understanding with a short adaptive quiz based on this module and nearby domain topics.</p>
        <div className="lesson-quiz-meta">
          <span>{questions.length} questions</span>
          <span>Best: {moduleState?.quizBestScore || 0}%</span>
          <span>Attempts: {moduleState?.quizAttempts || 0}</span>
        </div>
        <button className="btn-primary btn-sm" onClick={() => setStarted(true)}>🧪 Start Lesson Quiz</button>
      </div>
    );
  }

  const finished = currentIndex >= questions.length;
  if (finished) {
    const score = Math.round((results.filter(Boolean).length / questions.length) * 100);
    return (
      <div className="lesson-quiz-results">
        <div className={`lesson-quiz-score ${score >= 80 ? "pass" : score >= 60 ? "warn" : "fail"}`}>{score}%</div>
        <p>{results.filter(Boolean).length} of {questions.length} correct.</p>
        <p className="lesson-quiz-feedback">
          {score >= 80 ? "Strong retention. Move forward or challenge yourself with full practice." : score >= 60 ? "Decent understanding. Review the weak spots and retake this mini-quiz." : "Revisit the module notes, examples, and PM tools before moving on."}
        </p>
        <div className="lesson-quiz-actions">
          <button className="btn-primary btn-sm" onClick={() => {
            onSaveResult(score);
            setStarted(false);
          }}>Save Result</button>
          <button className="btn-ghost btn-sm" onClick={() => {
            setCurrentIndex(0);
            setSelectedAnswer(null);
            setChecked(false);
            setResults([]);
          }}>Retry</button>
          <button className="btn-ghost btn-sm" onClick={onOpenPractice}>More Practice</button>
        </div>
      </div>
    );
  }

  const question = questions[currentIndex];
  const isCorrect = selectedAnswer === question.answer;

  return (
    <div className="lesson-quiz-card">
      <div className="lesson-quiz-header">
        <span>Q{currentIndex + 1}/{questions.length}</span>
        <span>{question.difficulty}</span>
        <span>{question.type}</span>
      </div>
      <p className="lesson-quiz-question">{question.q}</p>
      <div className="lesson-quiz-options">
        {question.options.map((option, index) => {
          let className = "lesson-quiz-option";
          if (checked) {
            if (index === question.answer) className += " correct";
            else if (index === selectedAnswer) className += " incorrect";
          } else if (index === selectedAnswer) {
            className += " selected";
          }
          return (
            <button key={`${question.id}-${index}`} className={className} onClick={() => !checked && setSelectedAnswer(index)} disabled={checked}>
              <span className="lesson-quiz-letter">{String.fromCharCode(65 + index)}</span>
              <span>{option}</span>
            </button>
          );
        })}
      </div>
      {!checked ? (
        <button className="btn-primary btn-sm" disabled={selectedAnswer === null} onClick={() => {
          setChecked(true);
          setResults(prev => [...prev, selectedAnswer === question.answer]);
        }}>Check Answer</button>
      ) : (
        <>
          <div className={`lesson-quiz-explanation ${isCorrect ? "correct" : "incorrect"}`}>
            <strong>{isCorrect ? "✅ Correct" : "❌ Review this"}</strong>
            <p>{question.explanation}</p>
          </div>
          <button className="btn-primary btn-sm" onClick={() => {
            setCurrentIndex(prev => prev + 1);
            setSelectedAnswer(null);
            setChecked(false);
          }}>{currentIndex + 1 === questions.length ? "Finish Quiz" : "Next Question →"}</button>
        </>
      )}
    </div>
  );
}

export default function LearnPanel({ state, setActiveTab, updateModule, toggleChecklist, toggleBookmark, recordAssessment }) {
  const [selectedModule, setSelectedModule] = useState(null);
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [fontSize, setFontSize] = useState(16);
  const [fullscreen, setFullscreen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [scrollPct, setScrollPct] = useState(0);
  const [listSearch, setListSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [domainFilter, setDomainFilter] = useState("all");
  const contentRef = useRef(null);
  const sessionStartedRef = useRef(null);
  const lastSavedProgressRef = useRef(0);
  const didInitFromHashRef = useRef(false);

  const persistStudySession = useCallback((mod = selectedModule, pct = scrollPct) => {
    if (!mod || !sessionStartedRef.current) return;
    const elapsedHours = (Date.now() - sessionStartedRef.current) / 3600000;
    if (elapsedHours <= 0.002) return;
    updateModule(mod.id, {
      timeSpent: (state.modules[mod.id]?.timeSpent || 0) + elapsedHours,
      lastReadPct: pct,
      lastOpenedAt: new Date().toISOString(),
    });
    sessionStartedRef.current = Date.now();
  }, [scrollPct, selectedModule, state.modules, updateModule]);

  const loadModule = useCallback(async (mod) => {
    if (selectedModule?.id === mod.id && content) {
      return;
    }

    persistStudySession();
    setSelectedModule(mod);
    setLoading(true);
    setError("");
    setContent("");
    setScrollPct(0);
    lastSavedProgressRef.current = 0;
    window.location.hash = `learn-${mod.id}`;

    try {
      const url = getContentUrl(mod);
      const res = await fetch(url);
      if (!res.ok) throw new Error(`Could not load module (${res.status})`);
      const text = await res.text();
      setContent(text);
      sessionStartedRef.current = Date.now();
      if (state.modules[mod.id]?.status === "not-started") {
        updateModule(mod.id, {
          status: "in-progress",
          dateStarted: new Date().toISOString().split("T")[0],
          lastOpenedAt: new Date().toISOString(),
        });
      } else {
        updateModule(mod.id, { lastOpenedAt: new Date().toISOString() });
      }
    } catch (e) {
      setError("Could not load module content. Make sure the dev server is running.");
    }

    setLoading(false);
  }, [content, persistStudySession, selectedModule?.id, state.modules, updateModule]);

  useEffect(() => {
    if (didInitFromHashRef.current) return;
    didInitFromHashRef.current = true;

    const hash = window.location.hash;
    if (hash.startsWith("#learn-")) {
      const id = parseInt(hash.replace("#learn-", ""), 10);
      const mod = MODULES.find(m => m.id === id);
      if (mod) loadModule(mod);
    }
  }, [loadModule]);

  useEffect(() => () => persistStudySession(), [persistStudySession]);

  const currentIndex = selectedModule ? MODULES.findIndex(m => m.id === selectedModule.id) : -1;
  const prevModule = currentIndex > 0 ? MODULES[currentIndex - 1] : null;
  const nextModule = currentIndex < MODULES.length - 1 ? MODULES[currentIndex + 1] : null;

  useEffect(() => {
    if (!selectedModule) return;
    const handler = (e) => {
      if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA" || e.target.tagName === "SELECT") return;
      if (e.key === "ArrowRight" && nextModule) loadModule(nextModule);
      if (e.key === "ArrowLeft" && prevModule) loadModule(prevModule);
      if (e.key === "m" || e.key === "M") {
        if (state.modules[selectedModule.id]?.status !== "completed") {
          updateModule(selectedModule.id, { status: "completed", dateCompleted: new Date().toISOString().split("T")[0] });
        }
      }
      if (e.key === "Escape") setFullscreen(false);
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [loadModule, nextModule, prevModule, selectedModule, state.modules, updateModule]);

  useEffect(() => {
    const el = contentRef.current;
    if (!el) return;

    const onScroll = () => {
      const { scrollTop, scrollHeight, clientHeight } = el;
      const pct = scrollHeight <= clientHeight ? 100 : Math.round((scrollTop / (scrollHeight - clientHeight)) * 100);
      setScrollPct(pct);
    };

    el.addEventListener("scroll", onScroll);
    return () => el.removeEventListener("scroll", onScroll);
  }, [selectedModule]);

  useEffect(() => {
    if (!selectedModule) return;
    if (Math.abs(scrollPct - lastSavedProgressRef.current) < 10 && scrollPct !== 100) return;
    lastSavedProgressRef.current = scrollPct;
    updateModule(selectedModule.id, { lastReadPct: scrollPct });
  }, [scrollPct, selectedModule, updateModule]);

  const highlightSearch = (html, q) => {
    if (!q.trim()) return html;
    const escaped = q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const re = new RegExp(`(${escaped})`, "gi");
    return html.replace(re, '<mark class="search-highlight">$1</mark>');
  };

  const htmlContent = content ? marked.parse(content) : "";
  const displayHtml = searchQuery ? highlightSearch(htmlContent, searchQuery) : htmlContent;
  const readingTime = estimateReadingTime(content);
  const headings = useMemo(() => extractHeadings(content), [content]);

  useEffect(() => {
    if (!contentRef.current) return;
    const items = contentRef.current.querySelectorAll(".markdown-content h1, .markdown-content h2, .markdown-content h3");
    items.forEach((item) => {
      item.id = slugifyHeading(item.textContent || "heading");
    });
  }, [displayHtml]);

  const resumeModule = useMemo(() => {
    const active = MODULES.find(m => state.modules[m.id]?.status === "in-progress");
    if (active) return active;
    return [...MODULES]
      .filter(m => state.modules[m.id]?.lastOpenedAt)
      .sort((a, b) => new Date(state.modules[b.id]?.lastOpenedAt || 0) - new Date(state.modules[a.id]?.lastOpenedAt || 0))[0] || null;
  }, [state.modules]);

  const weakestDomain = useMemo(() => {
    const entries = [
      ["people", state.domainMastery?.people ?? 0],
      ["process", state.domainMastery?.process ?? 0],
      ["business", state.domainMastery?.business ?? 0],
    ];
    return entries.sort((a, b) => a[1] - b[1])[0][0];
  }, [state.domainMastery]);

  const weakestDomainModules = useMemo(() => MODULES
    .filter(m => m.domain.includes(weakestDomain))
    .filter(m => state.modules[m.id]?.status !== "completed")
    .slice(0, 3), [state.modules, weakestDomain]);

  const bookmarkedModules = useMemo(() => MODULES.filter(m => state.bookmarks?.[m.id]), [state.bookmarks]);

  const filteredMods = (mods) => mods
    .filter(m => !listSearch.trim() || m.title.toLowerCase().includes(listSearch.toLowerCase()) || getModuleMetadata(m.id).pmTools.some(tool => tool.toLowerCase().includes(listSearch.toLowerCase())))
    .filter(m => statusFilter === "all" || (state.modules[m.id]?.status || "not-started") === statusFilter)
    .filter(m => domainFilter === "all" || m.domain.includes(domainFilter));

  const selectedMeta = selectedModule ? getModuleMetadata(selectedModule.id) : null;
  const selectedState = selectedModule ? state.modules[selectedModule.id] : null;
  const selectedChecklist = selectedState?.checklist || {};
  const selectedChecklistProgress = checklistProgress(selectedChecklist);
  const saveLessonQuizResult = (score) => {
    const attempts = (selectedState?.quizAttempts || 0) + 1;
    const bestScore = Math.max(selectedState?.quizBestScore || 0, score);
    updateModule(selectedModule.id, {
      quizAttempts: attempts,
      lastQuizScore: score,
      quizBestScore: bestScore,
      quizCompletedAt: new Date().toISOString(),
    });

    if (selectedModule.domain.length > 0 && recordAssessment) {
      const domainScores = Object.fromEntries(
        selectedModule.domain.map((domain) => [domain, { percent: score, weight: 3 }])
      );
      recordAssessment({
        kind: "lesson-quiz",
        label: `Lesson Quiz — Module ${String(selectedModule.id).padStart(2, "0")}`,
        moduleId: selectedModule.id,
        totalQuestions: 3,
        correctAnswers: Math.round((score / 100) * 3),
        domainScores,
      });
    }
  };

  const jumpToHeading = (id) => {
    const target = contentRef.current?.querySelector(`#${id}`);
    if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className={`panel ${fullscreen ? "panel-fullscreen" : ""}`}>
      {!selectedModule ? (
        <>
          <div className="learn-list-header">
            <h2>📖 Learn — Zero to Hero PMP Path</h2>
            <div className="learn-list-filters">
              <input
                className="search-input"
                placeholder="🔍 Search modules or PM tools..."
                value={listSearch}
                onChange={e => setListSearch(e.target.value)}
              />
              <select className="learn-filter-select" value={statusFilter} onChange={e => setStatusFilter(e.target.value)}>
                <option value="all">All Statuses</option>
                <option value="not-started">Not Started</option>
                <option value="in-progress">In Progress</option>
                <option value="completed">Completed</option>
              </select>
              <select className="learn-filter-select" value={domainFilter} onChange={e => setDomainFilter(e.target.value)}>
                <option value="all">All Domains</option>
                <option value="people">People</option>
                <option value="process">Process</option>
                <option value="business">Business</option>
              </select>
            </div>
          </div>

          <p className="help-text">Use this as your main study cockpit: resume where you stopped, target your weakest PMP domain, bookmark tricky modules, and track notes directly while reading.</p>

          <div className="learn-summary-grid">
            <button className="learn-summary-card" onClick={() => resumeModule && loadModule(resumeModule)} disabled={!resumeModule}>
              <span className="learn-summary-label">Resume learning</span>
              <strong>{resumeModule ? `Module ${String(resumeModule.id).padStart(2, "0")}` : "All complete"}</strong>
              <span>{resumeModule ? `${resumeModule.title} · ${state.modules[resumeModule.id]?.lastReadPct || 0}% read` : "Move into mocks and final review"}</span>
            </button>
            <div className="learn-summary-card static">
              <span className="learn-summary-label">Weakest domain</span>
              <strong>{weakestDomain === "people" ? "People" : weakestDomain === "process" ? "Process" : "Business"}</strong>
              <span>{weakestDomainModules.length > 0 ? weakestDomainModules.map(mod => `M${String(mod.id).padStart(2, "0")}`).join(" · ") : "No remaining modules here"}</span>
            </div>
            <button className="learn-summary-card" onClick={() => bookmarkedModules[0] && loadModule(bookmarkedModules[0])} disabled={bookmarkedModules.length === 0}>
              <span className="learn-summary-label">Bookmarks</span>
              <strong>{bookmarkedModules.length}</strong>
              <span>{bookmarkedModules.length ? "Jump back into saved review modules" : "Bookmark difficult modules for rapid revision"}</span>
            </button>
            <div className="learn-summary-card static">
              <span className="learn-summary-label">Course system</span>
              <strong>25 modules + tools</strong>
              <span>Lessons, calculators, glossary, flashcards, quizzes, mocks, notes, checklists, formulas</span>
            </div>
          </div>

          {STAGES.map(stage => {
            const stageMods = filteredMods(MODULES.filter(m => m.stage === stage.id));
            if (stageMods.length === 0) return null;
            return (
              <div key={stage.id} className="learn-stage">
                <h3>{stage.icon} Stage {stage.id}: {stage.title}</h3>
                <div className="learn-module-grid">
                  {stageMods.map(mod => {
                    const modState = state.modules[mod.id];
                    const meta = getModuleMetadata(mod.id);
                    const progress = checklistProgress(modState?.checklist);
                    const statusIcon = modState?.status === "completed" ? "✅" : modState?.status === "in-progress" ? "🔶" : "📄";
                    const isBookmarked = state.bookmarks?.[mod.id];

                    return (
                      <button key={mod.id} className={`learn-module-card ${modState?.status || ""}`} onClick={() => loadModule(mod)}>
                        <div className="learn-card-top">
                          <span className="learn-card-num">{String(mod.id).padStart(2, "0")}</span>
                          <span className="learn-card-status">{statusIcon}</span>
                          {isBookmarked && <span className="learn-card-bookmark">🔖</span>}
                        </div>
                        <div className="learn-card-title">{mod.title}</div>
                        <div className="learn-card-meta">~{meta.estimatedMinutes} min read · {meta.pmTools.length} PM tools</div>
                        <div className="learn-card-domain-row">
                          {mod.domain.map(domain => <span key={domain} className="learn-domain-pill">{domain}</span>)}
                        </div>
                        <div className="learn-card-progress-row">
                          <span>{progress.done}/{progress.total} checklist</span>
                          <span>{modState?.lastReadPct || 0}% read</span>
                        </div>
                        <div className="learn-card-action">📖 Read Module →</div>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </>
      ) : (
        <div className={`learn-viewer ${fullscreen ? "viewer-fullscreen" : ""}`}>
          <div className="reading-progress-bar" style={{ width: `${scrollPct}%` }} />

          <div className="learn-nav">
            <button className="btn-ghost" onClick={() => { persistStudySession(); setSelectedModule(null); setFullscreen(false); window.location.hash = "#learn"; }}>← All Modules</button>
            <div className="learn-nav-title">
              <span className="learn-nav-num">Module {String(selectedModule.id).padStart(2, "0")}</span>
              <span className="learn-nav-name">{selectedModule.title}</span>
            </div>
            <div className="learn-nav-actions">
              <button className="btn-ghost btn-sm" title="Decrease font size" onClick={() => setFontSize(f => Math.max(12, f - 2))}>A-</button>
              <button className="btn-ghost btn-sm" title="Increase font size" onClick={() => setFontSize(f => Math.min(24, f + 2))}>A+</button>
              <button
                className={`btn-ghost btn-sm ${state.bookmarks?.[selectedModule.id] ? "btn-bookmarked" : ""}`}
                title="Bookmark this module"
                onClick={() => toggleBookmark && toggleBookmark(selectedModule.id)}
              >
                {state.bookmarks?.[selectedModule.id] ? "🔖" : "📌"}
              </button>
              <input
                className="search-input search-inline"
                placeholder="🔍 Search..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
              />
              <button className="btn-ghost btn-sm" title="Toggle fullscreen" onClick={() => setFullscreen(f => !f)}>
                {fullscreen ? "⊠" : "⛶"}
              </button>
              <button className="btn-ghost btn-sm" onClick={() => setActiveTab("reference")}>🔍 Reference</button>
              {state.modules[selectedModule.id]?.status !== "completed" ? (
                <button className="btn-primary btn-sm" onClick={() => updateModule(selectedModule.id, { status: "completed", dateCompleted: new Date().toISOString().split("T")[0] })}>
                  ✅ Mark Complete
                </button>
              ) : (
                <span className="completed-badge">✅ Completed</span>
              )}
            </div>
          </div>

          <div className="learn-meta-bar">
            <span>Module {selectedModule.id} of 25</span>
            <span>~{selectedMeta?.estimatedMinutes || readingTime} min read</span>
            <span>{Math.round(selectedState?.timeSpent || 0)}h tracked</span>
            <span className="scroll-pct">{scrollPct}% read</span>
            <div className="progress-bar-container" style={{ flex: 1, maxWidth: 200 }}>
              <div className="progress-bar" style={{ width: `${(selectedModule.id / 25) * 100}%`, background: "#6366f1" }}></div>
            </div>
          </div>

          <div className="learn-viewer-layout">
            <aside className="learn-sidebar">
              <div className="learn-sidebar-card">
                <div className="learn-sidebar-title">Study cockpit</div>
                <div className="learn-sidebar-stat-row"><span>Status</span><strong>{selectedState?.status || "not-started"}</strong></div>
                <div className="learn-sidebar-stat-row"><span>Checklist</span><strong>{selectedChecklistProgress.done}/{selectedChecklistProgress.total}</strong></div>
                <div className="learn-sidebar-stat-row"><span>Confidence</span><strong>{selectedState?.rating || 0}/5</strong></div>
                <div className="learn-rating-row">
                  {[1, 2, 3, 4, 5].map(value => (
                    <button key={value} className={`rating-pill ${(selectedState?.rating || 0) >= value ? "active" : ""}`} onClick={() => updateModule(selectedModule.id, { rating: value })}>
                      {value}
                    </button>
                  ))}
                </div>
              </div>

              <div className="learn-sidebar-card">
                <div className="learn-sidebar-title">PM tools in this module</div>
                <div className="learn-chip-row">
                  {(selectedMeta?.pmTools || []).map(tool => <span key={tool} className="learn-chip">{tool}</span>)}
                </div>
              </div>

              <div className="learn-sidebar-card">
                <div className="learn-sidebar-title">Quick checklist</div>
                <div className="learn-checklist-list">
                  {selectedModule.checklist.map((item, index) => (
                    <label key={item} className="learn-checklist-item">
                      <input type="checkbox" checked={!!selectedChecklist[index]} onChange={() => toggleChecklist && toggleChecklist(selectedModule.id, index)} />
                      <span>{item}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="learn-sidebar-card">
                <div className="learn-sidebar-title">Module notes</div>
                <textarea
                  className="learn-notes"
                  placeholder="Capture formulas, PMI-isms, traps, and your own examples here..."
                  value={selectedState?.notes || ""}
                  onChange={e => updateModule(selectedModule.id, { notes: e.target.value })}
                />
              </div>

              <div className="learn-sidebar-card">
                <div className="learn-sidebar-title">Lesson mini-quiz</div>
                <LessonMiniQuiz
                  module={selectedModule}
                  moduleState={selectedState}
                  onSaveResult={saveLessonQuizResult}
                  onOpenPractice={() => setActiveTab("practice")}
                />
              </div>

              {headings.length > 0 && (
                <div className="learn-sidebar-card">
                  <div className="learn-sidebar-title">Table of contents</div>
                  <div className="learn-toc-list">
                    {headings.map(heading => (
                      <button key={`${heading.id}-${heading.level}`} className={`learn-toc-item level-${heading.level}`} onClick={() => jumpToHeading(heading.id)}>
                        {heading.title}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </aside>

            <div className="learn-content-scroll" ref={contentRef}>
              {loading && <div className="learn-loading"><div className="spinner"></div> Loading module content...</div>}
              {error && <div className="learn-error">⚠️ {error}</div>}
              {displayHtml && <div className="markdown-content" style={{ fontSize: `${fontSize}px` }} dangerouslySetInnerHTML={{ __html: displayHtml }} />}
            </div>
          </div>

          <div className="learn-bottom-nav">
            {prevModule ? (
              <button className="btn-ghost learn-prev" onClick={() => loadModule(prevModule)}>
                ← {prevModule.title}
              </button>
            ) : <div />}
            {nextModule ? (
              <button className="btn-primary learn-next" onClick={() => loadModule(nextModule)}>
                {nextModule.title} →
              </button>
            ) : (
              <button className="btn-primary learn-next" onClick={() => setSelectedModule(null)}>
                🎉 Course Complete!
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
