import React, { useRef, useState } from "react";
import { INITIAL_STATE } from "../data/modules";

const PROFILES_KEY = "pmp-profiles";
const THEME_KEY = "pmp-theme";

function loadProfiles() {
  try { return JSON.parse(localStorage.getItem(PROFILES_KEY) || "[]"); } catch { return []; }
}

export default function SettingsPanel({ state, resetAll, setState, toggleLightMode }) {
  const [profiles, setProfiles] = useState(loadProfiles);
  const [newProfileName, setNewProfileName] = useState("");
  const [importText, setImportText] = useState("");
  const [importError, setImportError] = useState("");
  const [toast, setToast] = useState("");
  const fileInputRef = useRef(null);

  const showToast = (msg) => { setToast(msg); setTimeout(() => setToast(""), 3000); };

  const normalizeImportedState = (raw) => {
    const payload = raw?.state ? raw.state : raw;
    if (!payload || typeof payload !== "object") throw new Error("Backup payload is not a valid object");
    if (!payload.modules || !payload.examScores) throw new Error("Backup is missing required dashboard fields");
    return { ...INITIAL_STATE, ...payload };
  };

  // Export full state as JSON
  const exportJSON = () => {
    const packageData = {
      app: "pmp-dashboard",
      version: 2,
      exportedAt: new Date().toISOString(),
      includes: ["modules", "notes", "quiz scores", "bookmarks", "study log", "exam scores", "decision simulator"],
      state,
    };
    const json = JSON.stringify(packageData, null, 2);
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `pmp-backup-${new Date().toISOString().split("T")[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast("✅ Backup downloaded!");
  };

  // Import JSON
  const importJSON = () => {
    try {
      const parsed = JSON.parse(importText);
      setState(normalizeImportedState(parsed));
      setImportText("");
      setImportError("");
      showToast("✅ Progress imported successfully!");
    } catch (e) {
      setImportError("Invalid JSON: " + e.message);
    }
  };

  const importFromFile = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      setState(normalizeImportedState(parsed));
      setImportText("");
      setImportError("");
      showToast(`✅ Imported backup from ${file.name}`);
    } catch (e) {
      setImportError("File import failed: " + e.message);
    } finally {
      event.target.value = "";
    }
  };

  // Export exam scores as CSV
  const exportCSV = () => {
    const headers = ["Name", "Date", "People", "Process", "Business", "Total", "MaxTotal", "Score%", "Passed", "Time"];
    const rows = state.examScores.map(e => [
      e.name, e.date, e.people, e.process, e.business, e.total, e.maxTotal,
      e.total && e.maxTotal ? Math.round(e.total / e.maxTotal * 100) + "%" : "",
      e.passed ? "Yes" : "No", e.time
    ]);
    const csv = [headers, ...rows].map(r => r.map(c => `"${c || ""}"`).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `pmp-exam-scores-${new Date().toISOString().split("T")[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    showToast("✅ CSV exported!");
  };

  // Export progress as formatted PDF-ready text (print)
  const printProgress = () => {
    window.print();
  };

  // Save a profile snapshot
  const saveProfile = () => {
    if (!newProfileName.trim()) return;
    const profile = {
      id: Date.now(),
      name: newProfileName.trim(),
      date: new Date().toISOString().split("T")[0],
      snapshot: state,
    };
    const updated = [...profiles, profile];
    setProfiles(updated);
    localStorage.setItem(PROFILES_KEY, JSON.stringify(updated));
    setNewProfileName("");
    showToast(`✅ Profile "${profile.name}" saved!`);
  };

  const loadProfile = (profile) => {
    if (window.confirm(`Load profile "${profile.name}"? This will replace current progress.`)) {
      setState({ ...INITIAL_STATE, ...profile.snapshot });
      showToast(`✅ Loaded profile: ${profile.name}`);
    }
  };

  const deleteProfile = (id) => {
    const updated = profiles.filter(p => p.id !== id);
    setProfiles(updated);
    localStorage.setItem(PROFILES_KEY, JSON.stringify(updated));
    showToast("🗑️ Profile deleted");
  };

  return (
    <div className="panel">
      <h2>⚙️ Settings & Data</h2>

      {toast && <div className="toast-banner">{toast}</div>}

      <div className="settings-grid">
        {/* Theme */}
        <div className="settings-card">
          <h3>🎨 Appearance</h3>
          <div className="theme-options">
            {[[false, "🌙 Dark Theme"], [true, "☀️ Light Theme"]].map(([isLight, label]) => (
              <button key={String(isLight)} className={`theme-btn ${state.lightMode === isLight ? "active" : ""}`} onClick={toggleLightMode}>
                {label}
              </button>
            ))}
          </div>
          <p className="help-text">Theme is saved to your browser.</p>
        </div>

        {/* Backup & Restore */}
        <div className="settings-card">
          <h3>💾 Backup & Restore</h3>
          <div className="backup-actions">
            <button className="btn-primary" onClick={exportJSON}>⬇️ Download Backup (JSON)</button>
            <button className="btn-ghost" onClick={exportCSV}>📊 Export Scores (CSV)</button>
            <button className="btn-ghost" onClick={printProgress}>🖨️ Print Progress Report</button>
            <button className="btn-ghost" onClick={() => navigator.clipboard.writeText(JSON.stringify({ app: "pmp-dashboard", version: 2, exportedAt: new Date().toISOString(), state }, null, 2)).then(() => showToast("✅ Backup copied to clipboard!"))}>📋 Copy Backup JSON</button>
          </div>
          <div className="import-section">
            <h4>Restore from Backup</h4>
            <input ref={fileInputRef} type="file" accept="application/json,.json" style={{ display: "none" }} onChange={importFromFile} />
            <button className="btn-ghost" onClick={() => fileInputRef.current?.click()}>📂 Import from File</button>
            <textarea
              className="import-textarea"
              placeholder="Paste backup JSON here..."
              value={importText}
              onChange={e => { setImportText(e.target.value); setImportError(""); }}
              rows={4}
            />
            {importError && <div className="import-error">⚠️ {importError}</div>}
            <button className="btn-primary" onClick={importJSON} disabled={!importText.trim()}>⬆️ Restore Progress</button>
            <p className="help-text">Backups include notes, bookmarks, quiz history, lesson progress, decision simulator scores, and study logs.</p>
          </div>
        </div>

        {/* Profiles */}
        <div className="settings-card">
          <h3>👤 Learner Profiles</h3>
          <p className="help-text">Save multiple snapshots of your progress (e.g., different study attempts).</p>
          <div className="profile-create">
            <input placeholder="Profile name (e.g. Attempt 1, Jan 2026)" value={newProfileName} onChange={e => setNewProfileName(e.target.value)} />
            <button className="btn-primary" onClick={saveProfile} disabled={!newProfileName.trim()}>💾 Save Profile</button>
          </div>
          {profiles.length > 0 ? (
            <div className="profiles-list">
              {profiles.map(p => (
                <div key={p.id} className="profile-item">
                  <div className="profile-info">
                    <strong>{p.name}</strong>
                    <span>{p.date}</span>
                  </div>
                  <div className="profile-actions">
                    <button className="btn-ghost btn-sm" onClick={() => loadProfile(p)}>⬆️ Load</button>
                    <button className="btn-danger btn-sm" onClick={() => deleteProfile(p.id)}>🗑️</button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="help-text">No profiles saved yet.</p>
          )}
        </div>

        {/* Keyboard Shortcuts */}
        <div className="settings-card">
          <h3>⌨️ Keyboard Shortcuts</h3>
          <div className="shortcuts-table">
            <div className="shortcut-row"><kbd>←</kbd> <kbd>→</kbd> <span>Previous / Next module (in Learn)</span></div>
            <div className="shortcut-row"><kbd>M</kbd> <span>Mark current module complete (in Learn)</span></div>
            <div className="shortcut-row"><kbd>1</kbd>—<kbd>9</kbd>, <kbd>0</kbd> <span>Switch to tab by number (0 = tab 10)</span></div>
            <div className="shortcut-row"><kbd>Space</kbd> <span>Flip flashcard</span></div>
            <div className="shortcut-row"><kbd>K</kbd> <span>Flashcard: I know this</span></div>
            <div className="shortcut-row"><kbd>R</kbd> <span>Flashcard: Review again</span></div>
          </div>
          <p className="help-text">Shortcuts work when not focused on an input.</p>
        </div>

        {/* Danger Zone */}
        <div className="settings-card danger-zone">
          <h3>⚠️ Danger Zone</h3>
          <p className="help-text">This will permanently erase ALL your progress, scores, and settings.</p>
          <button className="btn-danger" onClick={() => {
            if (window.confirm("Are you sure? This cannot be undone.")) {
              resetAll();
            }
          }}>🗑️ Reset All Progress</button>
        </div>
      </div>
    </div>
  );
}
