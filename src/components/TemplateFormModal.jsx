import { useState } from "react";
import Modal from "./Modal.jsx";

const LEVELS = ["Low", "Medium", "High", "Critical"];

const toText = (arr) => (Array.isArray(arr) ? arr.join("\n") : "");
const toList = (text) =>
  text
    .split("\n")
    .map((s) => s.trim())
    .filter(Boolean);

export default function TemplateFormModal({ mode, initialData, onClose, onSave }) {
  const [name, setName] = useState(initialData?.name || "");
  const [severity, setSeverity] = useState(initialData?.severity || "Medium");
  const [risk, setRisk] = useState(initialData?.risk || "Medium");
  const [description, setDescription] = useState(initialData?.description || "");
  const [howItWorks, setHowItWorks] = useState(initialData?.howItWorks || "");
  const [indicators, setIndicators] = useState(toText(initialData?.indicators));
  const [realWorld, setRealWorld] = useState(initialData?.realWorld || "");
  const [mitre, setMitre] = useState(initialData?.mitre || "");
  const [mitigation, setMitigation] = useState(toText(initialData?.mitigation));
  const [remediation, setRemediation] = useState(toText(initialData?.remediation));
  const [prevention, setPrevention] = useState(toText(initialData?.prevention));
  const [tools, setTools] = useState(toText(initialData?.tools));
  const [references, setReferences] = useState(toText(initialData?.references));
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !description.trim()) {
      setError("Template name and description are required.");
      return;
    }
    onSave({
      name: name.trim(),
      severity,
      risk,
      description: description.trim(),
      howItWorks: howItWorks.trim(),
      indicators: toList(indicators),
      realWorld: realWorld.trim(),
      mitre: mitre.trim(),
      mitigation: toList(mitigation),
      remediation: toList(remediation),
      prevention: toList(prevention),
      tools: toList(tools),
      references: toList(references),
    });
  };

  return (
    <Modal
      title={mode === "edit" ? `✏️ Edit Attack Template — ${initialData?.name || ""}` : "➕ Add New Attack Template"}
      onClose={onClose}
      wide
    >
      <form className="form" onSubmit={handleSubmit}>
        <div className="form-grid-2">
          <label className="form-field">
            <span className="form-label">Name</span>
            <input
              className="form-input"
              autoFocus
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Credential Stuffing"
            />
          </label>
          <label className="form-field">
            <span className="form-label">MITRE Mapping</span>
            <input
              className="form-input"
              value={mitre}
              onChange={(e) => setMitre(e.target.value)}
              placeholder="e.g. T1110.004 – Credential Stuffing"
            />
          </label>
        </div>

        <div className="form-grid-2">
          <label className="form-field">
            <span className="form-label">Severity</span>
            <select className="form-input" value={severity} onChange={(e) => setSeverity(e.target.value)}>
              {LEVELS.map((lvl) => (
                <option key={lvl} value={lvl}>
                  {lvl}
                </option>
              ))}
            </select>
          </label>
          <label className="form-field">
            <span className="form-label">Risk Level</span>
            <select className="form-input" value={risk} onChange={(e) => setRisk(e.target.value)}>
              {LEVELS.map((lvl) => (
                <option key={lvl} value={lvl}>
                  {lvl}
                </option>
              ))}
            </select>
          </label>
        </div>

        <label className="form-field">
          <span className="form-label">Description</span>
          <textarea className="form-textarea" rows={2} value={description} onChange={(e) => setDescription(e.target.value)} />
        </label>

        <label className="form-field">
          <span className="form-label">How It Works</span>
          <textarea className="form-textarea" rows={3} value={howItWorks} onChange={(e) => setHowItWorks(e.target.value)} />
        </label>

        <label className="form-field">
          <span className="form-label">
            Common Indicators <em>(one per line)</em>
          </span>
          <textarea className="form-textarea" rows={3} value={indicators} onChange={(e) => setIndicators(e.target.value)} />
        </label>

        <label className="form-field">
          <span className="form-label">Real World Example</span>
          <textarea className="form-textarea" rows={2} value={realWorld} onChange={(e) => setRealWorld(e.target.value)} />
        </label>

        <label className="form-field">
          <span className="form-label">
            Mitigation <em>(one per line)</em>
          </span>
          <textarea className="form-textarea" rows={3} value={mitigation} onChange={(e) => setMitigation(e.target.value)} />
        </label>

        <label className="form-field">
          <span className="form-label">
            Remediation <em>(one per line)</em>
          </span>
          <textarea className="form-textarea" rows={3} value={remediation} onChange={(e) => setRemediation(e.target.value)} />
        </label>

        <label className="form-field">
          <span className="form-label">
            Prevention <em>(one per line)</em>
          </span>
          <textarea className="form-textarea" rows={3} value={prevention} onChange={(e) => setPrevention(e.target.value)} />
        </label>

        <label className="form-field">
          <span className="form-label">
            Tools <em>(one per line)</em>
          </span>
          <textarea className="form-textarea" rows={2} value={tools} onChange={(e) => setTools(e.target.value)} />
        </label>

        <label className="form-field">
          <span className="form-label">
            References <em>(one per line)</em>
          </span>
          <textarea className="form-textarea" rows={2} value={references} onChange={(e) => setReferences(e.target.value)} />
        </label>

        {error && <div className="form-error">{error}</div>}

        <div className="form-actions">
          <button type="button" className="btn btn-ghost" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" className="btn btn-primary">
            {mode === "edit" ? "Save Changes" : "Create Template"}
          </button>
        </div>
      </form>
    </Modal>
  );
}
