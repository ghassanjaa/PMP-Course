import React, { useState, useMemo } from "react";
import { GLOSSARY, ITTO_DATA, PROCESS_MATRIX } from "../data/referenceData";
import { EVM_FORMULAS, OTHER_FORMULAS } from "../data/modules";

// ============================================================
// GLOSSARY
// ============================================================
function GlossarySection() {
  const [search, setSearch] = useState("");
  const [selCategory, setSelCategory] = useState("All");

  const categories = ["All", ...new Set(GLOSSARY.map(g => g.category))].sort();

  const filtered = useMemo(() => {
    return GLOSSARY
      .filter(g => selCategory === "All" || g.category === selCategory)
      .filter(g => !search || g.term.toLowerCase().includes(search.toLowerCase()) || g.definition.toLowerCase().includes(search.toLowerCase()))
      .sort((a, b) => a.term.localeCompare(b.term));
  }, [search, selCategory]);

  return (
    <div className="ref-section">
      <div className="ref-controls">
        <input className="ref-search" placeholder="🔍 Search terms and definitions..." value={search} onChange={e => setSearch(e.target.value)} />
        <div className="ref-cats">
          {categories.map(c => (
            <button key={c} className={`fc-cat-btn ${selCategory === c ? "active" : ""}`} onClick={() => setSelCategory(c)}>{c}</button>
          ))}
        </div>
      </div>
      <div className="glossary-count">{filtered.length} term{filtered.length !== 1 ? "s" : ""}</div>
      <div className="glossary-grid">
        {filtered.map(g => (
          <div key={g.term} className="glossary-card">
            <div className="glossary-term">{g.term}</div>
            <div className="glossary-category">{g.category}</div>
            <div className="glossary-def">{g.definition}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ============================================================
// ITTO REFERENCE
// ============================================================
function ITTOSection() {
  const [search, setSearch] = useState("");
  const [selGroup, setSelGroup] = useState("All");

  const groups = ["All", ...new Set(ITTO_DATA.map(i => i.group))];

  const filtered = ITTO_DATA
    .filter(p => selGroup === "All" || p.group === selGroup)
    .filter(p => !search || p.process.toLowerCase().includes(search.toLowerCase()) ||
      [...p.inputs, ...p.tools, ...p.outputs].some(s => s.toLowerCase().includes(search.toLowerCase())));

  return (
    <div className="ref-section">
      <div className="ref-controls">
        <input className="ref-search" placeholder="🔍 Search processes, inputs, tools, outputs..." value={search} onChange={e => setSearch(e.target.value)} />
        <div className="ref-cats">
          {groups.map(g => (
            <button key={g} className={`fc-cat-btn ${selGroup === g ? "active" : ""}`} onClick={() => setSelGroup(g)}>{g}</button>
          ))}
        </div>
      </div>
      <div className="itto-list">
        {filtered.map(p => (
          <div key={p.process} className="itto-card">
            <div className="itto-header">
              <span className="itto-group">{p.group}</span>
              <span className="itto-process">{p.process}</span>
            </div>
            <div className="itto-body">
              <div className="itto-col">
                <div className="itto-col-title inputs">📥 Inputs</div>
                <ul>{p.inputs.map((i,idx) => <li key={idx}>{i}</li>)}</ul>
              </div>
              <div className="itto-col">
                <div className="itto-col-title tools">🔧 Tools & Techniques</div>
                <ul>{p.tools.map((t,idx) => <li key={idx}>{t}</li>)}</ul>
              </div>
              <div className="itto-col">
                <div className="itto-col-title outputs">📤 Outputs</div>
                <ul>{p.outputs.map((o,idx) => <li key={idx}>{o}</li>)}</ul>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ============================================================
// PROCESS GROUP MATRIX
// ============================================================
function ProcessMatrix() {
  const { knowledge_areas, process_groups, processes } = PROCESS_MATRIX;
  const groupColors = { Initiating: "#f59e0b", Planning: "#3b82f6", Executing: "#22c55e", "M&C": "#a78bfa", Closing: "#ef4444" };

  return (
    <div className="ref-section">
      <p className="help-text">PMBOK 6 process mapping — Knowledge Areas × Process Groups</p>
      <div className="process-matrix-wrap">
        <table className="process-matrix">
          <thead>
            <tr>
              <th>Knowledge Area</th>
              {process_groups.map(g => <th key={g} style={{ color: groupColors[g] }}>{g}</th>)}
            </tr>
          </thead>
          <tbody>
            {knowledge_areas.map(ka => (
              <tr key={ka}>
                <td className="ka-name">{ka}</td>
                {process_groups.map(pg => {
                  const procs = (processes[ka] || {})[pg] || [];
                  return (
                    <td key={pg} className="pm-cell">
                      {procs.map((p, i) => <div key={i} className="pm-process" style={{ borderLeftColor: groupColors[pg] }}>{p}</div>)}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ============================================================
// AGILE vs PREDICTIVE COMPARISON
// ============================================================
function AgileComparison() {
  const rows = [
    { aspect: "Approach", predictive: "Plan-driven, defined upfront", agile: "Iterative, emergent" },
    { aspect: "Requirements", predictive: "Fixed at start, formal change control", agile: "Evolve throughout, backlog" },
    { aspect: "Planning", predictive: "Comprehensive planning before execution", agile: "Rolling wave, sprint planning" },
    { aspect: "Delivery", predictive: "Single delivery at end", agile: "Incremental deliveries each sprint" },
    { aspect: "Change", predictive: "Controlled via CCB", agile: "Embraced and expected" },
    { aspect: "Team", predictive: "Specialized roles, functional", agile: "Self-organizing, cross-functional" },
    { aspect: "Customer", predictive: "Involved at milestones", agile: "Continuous collaboration" },
    { aspect: "Documentation", predictive: "Comprehensive documents required", agile: "Just enough, working software preferred" },
    { aspect: "Risk", predictive: "Upfront risk planning", agile: "Addressed each iteration" },
    { aspect: "Schedule", predictive: "Gantt charts, critical path", agile: "Sprints, velocity, burndown" },
    { aspect: "Best For", predictive: "Stable, well-defined requirements (construction, manufacturing)", agile: "Complex, evolving requirements (software, R&D)" },
    { aspect: "Examples", predictive: "PMBOK 6, Waterfall", agile: "Scrum, Kanban, SAFe, XP" },
    { aspect: "PMI Framework", predictive: "PMBOK Process Groups", agile: "Agile Practice Guide" },
    { aspect: "Roles", predictive: "PM, Sponsor, Team Members", agile: "Product Owner, Scrum Master, Dev Team" },
  ];

  return (
    <div className="ref-section">
      <table className="comparison-table">
        <thead>
          <tr>
            <th>Aspect</th>
            <th style={{ color: "#3b82f6" }}>📋 Predictive (Waterfall)</th>
            <th style={{ color: "#22c55e" }}>⚡ Agile / Iterative</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(r => (
            <tr key={r.aspect}>
              <td className="comparison-aspect">{r.aspect}</td>
              <td className="comparison-pred">{r.predictive}</td>
              <td className="comparison-agile">{r.agile}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// ============================================================
// INTERACTIVE FORMULA CALCULATOR
// ============================================================
function FormulaCalculator() {
  const [inputs, setInputs] = useState({ BAC: "", EV: "", AC: "", PV: "" });
  const [schedInputs, setSchedInputs] = useState({ O: "", M: "", P: "" });
  const [commInput, setCommInput] = useState("");
  const [npvInput, setNpvInput] = useState({ FV: "", r: "", n: "" });

  const n = (v) => parseFloat(v) || 0;
  const B = n(inputs.BAC), EV = n(inputs.EV), AC = n(inputs.AC), PV = n(inputs.PV);
  const hasEVM = B > 0 || EV > 0 || AC > 0 || PV > 0;

  const CPI = AC > 0 ? EV/AC : null;
  const SPI = PV > 0 ? EV/PV : null;
  const CV = EV - AC;
  const SV = EV - PV;
  const EAC = CPI && CPI > 0 ? B/CPI : null;
  const ETC = EAC !== null ? EAC - AC : null;
  const VAC = EAC !== null ? B - EAC : null;

  const O = n(schedInputs.O), M = n(schedInputs.M), P = n(schedInputs.P);
  const pertEst = (O + 4*M + P) / 6;
  const pertSD = (P - O) / 6;

  const commN = parseFloat(commInput);
  const commChannels = !isNaN(commN) && commN > 0 ? commN*(commN-1)/2 : null;

  const FV = n(npvInput.FV), r = n(npvInput.r)/100, nYrs = n(npvInput.n);
  const PVcalc = (FV > 0 && r >= 0 && nYrs > 0) ? FV / Math.pow(1+r, nYrs) : null;

  return (
    <div className="ref-section">
      <div className="calc-grid">
        {/* EVM Calculator */}
        <div className="calc-card">
          <h4>📊 EVM Calculator</h4>
          <div className="calc-inputs">
            {[["BAC","Budget at Completion"],["EV","Earned Value"],["AC","Actual Cost"],["PV","Planned Value"]].map(([k,label]) => (
              <div key={k} className="calc-input-row">
                <label>{k} <span className="calc-label-full">({label})</span></label>
                <input type="number" value={inputs[k]} onChange={e => setInputs(i => ({...i,[k]:e.target.value}))} placeholder="$0" />
              </div>
            ))}
          </div>
          {hasEVM && (
            <div className="calc-results">
              {[
                ["CPI", CPI, CPI !== null ? (CPI >= 1 ? "under-budget" : "over-budget") : ""],
                ["SPI", SPI, SPI !== null ? (SPI >= 1 ? "on-track" : "behind") : ""],
                ["CV", CV, CV >= 0 ? "under-budget" : "over-budget"],
                ["SV", SV, SV >= 0 ? "on-track" : "behind"],
                ["EAC", EAC ? `$${EAC.toFixed(0)}` : null, ""],
                ["ETC", ETC ? `$${ETC.toFixed(0)}` : null, ""],
                ["VAC", VAC ? `$${VAC.toFixed(0)}` : null, VAC >= 0 ? "under-budget" : "over-budget"],
              ].map(([label, val, cls]) => val !== null && (
                <div key={label} className={`calc-result-row ${cls}`}>
                  <span className="calc-result-label">{label}</span>
                  <span className="calc-result-value">{typeof val === "number" ? val.toFixed(2) : val}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* PERT Calculator */}
        <div className="calc-card">
          <h4>📅 PERT Calculator</h4>
          <div className="calc-inputs">
            {[["O","Optimistic"],["M","Most Likely"],["P","Pessimistic"]].map(([k,label]) => (
              <div key={k} className="calc-input-row">
                <label>{k} <span className="calc-label-full">({label})</span></label>
                <input type="number" value={schedInputs[k]} onChange={e => setSchedInputs(i => ({...i,[k]:e.target.value}))} placeholder="0" />
              </div>
            ))}
          </div>
          {O > 0 || M > 0 || P > 0 ? (
            <div className="calc-results">
              <div className="calc-result-row"><span>PERT Estimate</span><span>{pertEst.toFixed(2)} days</span></div>
              <div className="calc-result-row"><span>Std. Deviation</span><span>{pertSD.toFixed(2)}</span></div>
              <div className="calc-result-row"><span>68% range</span><span>{(pertEst-pertSD).toFixed(1)} – {(pertEst+pertSD).toFixed(1)}</span></div>
              <div className="calc-result-row"><span>95% range</span><span>{(pertEst-2*pertSD).toFixed(1)} – {(pertEst+2*pertSD).toFixed(1)}</span></div>
            </div>
          ) : null}
        </div>

        {/* Comm Channels */}
        <div className="calc-card">
          <h4>📡 Communication Channels</h4>
          <div className="calc-inputs">
            <div className="calc-input-row">
              <label>Number of Stakeholders (n)</label>
              <input type="number" value={commInput} onChange={e => setCommInput(e.target.value)} placeholder="0" min="0" />
            </div>
          </div>
          {commChannels !== null && (
            <div className="calc-results">
              <div className="calc-result-row"><span>Channels: n(n-1)/2</span><span>{commChannels}</span></div>
              <div className="calc-formula">Formula: {commN}×{commN-1}/2 = {commChannels}</div>
            </div>
          )}
        </div>

        {/* Present Value */}
        <div className="calc-card">
          <h4>💰 Present Value Calculator</h4>
          <div className="calc-inputs">
            <div className="calc-input-row"><label>Future Value ($)</label><input type="number" value={npvInput.FV} onChange={e => setNpvInput(i => ({...i,FV:e.target.value}))} placeholder="100000" /></div>
            <div className="calc-input-row"><label>Discount Rate (%)</label><input type="number" value={npvInput.r} onChange={e => setNpvInput(i => ({...i,r:e.target.value}))} placeholder="5" /></div>
            <div className="calc-input-row"><label>Years (n)</label><input type="number" value={npvInput.n} onChange={e => setNpvInput(i => ({...i,n:e.target.value}))} placeholder="3" /></div>
          </div>
          {PVcalc !== null && (
            <div className="calc-results">
              <div className="calc-result-row"><span>Present Value</span><span>${PVcalc.toFixed(2)}</span></div>
              <div className="calc-formula">PV = {FV} / (1+{r})^{nYrs}</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ============================================================
// MAIN REFERENCE PANEL
// ============================================================
export default function ReferencePanel() {
  const [subTab, setSubTab] = useState("glossary");

  const SUB_TABS = [
    { key: "glossary", label: "📖 Glossary" },
    { key: "itto", label: "🔧 ITTO" },
    { key: "matrix", label: "📊 Process Matrix" },
    { key: "comparison", label: "⚡ Agile vs Predictive" },
    { key: "calculator", label: "🧮 Calculator" },
  ];

  return (
    <div className="panel">
      <h2>📚 Reference Library</h2>
      <div className="sub-tab-row">
        {SUB_TABS.map(t => (
          <button key={t.key} className={`sub-tab-btn ${subTab === t.key ? "active" : ""}`} onClick={() => setSubTab(t.key)}>
            {t.label}
          </button>
        ))}
      </div>

      {subTab === "glossary" && <GlossarySection />}
      {subTab === "itto" && <ITTOSection />}
      {subTab === "matrix" && <ProcessMatrix />}
      {subTab === "comparison" && <AgileComparison />}
      {subTab === "calculator" && <FormulaCalculator />}
    </div>
  );
}
