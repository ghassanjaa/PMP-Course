import React from "react";
import { EVM_FORMULAS, OTHER_FORMULAS, CONCEPTS, KNOWLEDGE_AREAS } from "../data/modules";

function ConfidenceStars({ value, onChange, max = 3 }) {
  return (
    <span className="confidence-stars">
      {Array.from({ length: max }, (_, i) => (
        <span key={i} className={`star ${i < value ? "filled" : ""}`}
          onClick={() => onChange(i + 1 === value ? 0 : i + 1)}>★</span>
      ))}
    </span>
  );
}

export default function FormulasPanel({ state, updateFormula, updateConcept, updateKnowledgeArea }) {
  const evmFormulas = state.formulas.evm;
  const otherFormulas = state.formulas.other;

  const evmMastered = EVM_FORMULAS.filter(f => evmFormulas[f.key]?.confidence >= 3).length;
  const otherMastered = OTHER_FORMULAS.filter(f => otherFormulas[f.key]?.confidence >= 3).length;
  const conceptsMastered = CONCEPTS.filter((_, i) => state.concepts[i]?.confidence >= 3).length;
  const totalFormulas = EVM_FORMULAS.length + OTHER_FORMULAS.length;
  const totalMastered = evmMastered + otherMastered;

  return (
    <div className="panel">
      <h2>🧠 Formula & Concept Mastery</h2>

      <div className="stats-grid three">
        <div className="stat-card">
          <div className="stat-number">{evmMastered}/{EVM_FORMULAS.length}</div>
          <div className="stat-label">EVM Formulas Mastered</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{totalMastered}/{totalFormulas}</div>
          <div className="stat-label">All Formulas Mastered</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{conceptsMastered}/{CONCEPTS.length}</div>
          <div className="stat-label">Concepts Mastered</div>
        </div>
      </div>

      <h3>EVM Formulas — The Most Critical</h3>
      <div className="table-wrapper">
        <table className="formula-table">
          <thead>
            <tr><th>Formula</th><th>Expression</th><th>Recall</th><th>Calculate</th><th>Interpret</th><th>Confidence</th></tr>
          </thead>
          <tbody>
            {EVM_FORMULAS.map(f => {
              const fs = evmFormulas[f.key] || {};
              return (
                <tr key={f.key} className={fs.confidence >= 3 ? "mastered" : ""}>
                  <td className="formula-name">{f.name}</td>
                  <td className="formula-expr"><code>{f.formula}</code></td>
                  <td><input type="checkbox" checked={!!fs.recall} onChange={() => updateFormula("evm", f.key, { recall: !fs.recall })} /></td>
                  <td><input type="checkbox" checked={!!fs.calculate} onChange={() => updateFormula("evm", f.key, { calculate: !fs.calculate })} /></td>
                  <td><input type="checkbox" checked={!!fs.interpret} onChange={() => updateFormula("evm", f.key, { interpret: !fs.interpret })} /></td>
                  <td><ConfidenceStars value={fs.confidence || 0} onChange={v => updateFormula("evm", f.key, { confidence: v })} /></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <h3>Schedule, Estimation & Financial Formulas</h3>
      <div className="table-wrapper">
        <table className="formula-table">
          <thead>
            <tr><th>Formula</th><th>Expression</th><th>Recall</th><th>Calculate</th><th>Confidence</th></tr>
          </thead>
          <tbody>
            {OTHER_FORMULAS.map(f => {
              const fs = otherFormulas[f.key] || {};
              return (
                <tr key={f.key} className={fs.confidence >= 3 ? "mastered" : ""}>
                  <td className="formula-name">{f.name}</td>
                  <td className="formula-expr"><code>{f.formula}</code></td>
                  <td><input type="checkbox" checked={!!fs.recall} onChange={() => updateFormula("other", f.key, { recall: !fs.recall })} /></td>
                  <td><input type="checkbox" checked={!!fs.calculate} onChange={() => updateFormula("other", f.key, { calculate: !fs.calculate })} /></td>
                  <td><ConfidenceStars value={fs.confidence || 0} onChange={v => updateFormula("other", f.key, { confidence: v })} /></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <h3>Critical Concepts</h3>
      <div className="concepts-grid">
        {CONCEPTS.map((c, i) => {
          const cs = state.concepts[i] || {};
          return (
            <div key={i} className={`concept-card ${cs.confidence >= 3 ? "mastered" : ""}`}>
              <div className="concept-name">{c}</div>
              <div className="concept-checks">
                <label><input type="checkbox" checked={!!cs.explain} onChange={() => updateConcept(i, { explain: !cs.explain })} /> Explain</label>
                <label><input type="checkbox" checked={!!cs.apply} onChange={() => updateConcept(i, { apply: !cs.apply })} /> Apply</label>
              </div>
              <ConfidenceStars value={cs.confidence || 0} onChange={v => updateConcept(i, { confidence: v })} />
            </div>
          );
        })}
      </div>

      <h3>📚 Knowledge Area Confidence Matrix</h3>
      <p className="help-text">Rate your confidence 0-10 for each area across time periods. Target: all areas ≥ 7.</p>
      <div className="table-wrapper">
        <table className="ka-table">
          <thead>
            <tr><th>Knowledge Area</th><th>Week 2</th><th>Week 4</th><th>Week 6</th><th>Week 8</th><th>Final</th></tr>
          </thead>
          <tbody>
            {KNOWLEDGE_AREAS.map((k, i) => {
              const ks = state.knowledgeAreas[i] || {};
              return (
                <tr key={i}>
                  <td className="ka-name">{k}</td>
                  {["week2","week4","week6","week8","final"].map(period => (
                    <td key={period}>
                      <input type="number" min="0" max="10"
                        className={`ka-input ${(ks[period] || 0) >= 7 ? "good" : (ks[period] || 0) >= 4 ? "ok" : ""}`}
                        value={ks[period] || ""}
                        onChange={e => updateKnowledgeArea(i, { [period]: Math.min(10, Math.max(0, parseInt(e.target.value) || 0)) })}
                      />
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
