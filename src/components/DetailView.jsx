import { addRipple } from "../utils/ripple.js";
import { SEVERITY_COLOR, severityPct } from "../data/threatData.js";
import Badge from "./Badge.jsx";
import Accordion from "./Accordion.jsx";

function ListBlock({ items }) {
  return (
    <ul>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

export default function DetailView({ hidden, category, attack, onBack, isAdmin, onEditTemplate, onDeleteTemplate }) {
  if (!attack || !category) {
    return <section className={`view${hidden ? " hidden" : ""}`} data-view-section="detail" />;
  }

  const sections = [
    { icon: "📝", title: "Description", body: <p>{attack.description}</p> },
    { icon: "⚙", title: "How It Works", body: <p>{attack.howItWorks}</p> },
    { icon: "🔍", title: "Common Indicators", body: <ListBlock items={attack.indicators} /> },
    { icon: "🌍", title: "Real World Example", body: <p>{attack.realWorld}</p> },
    { icon: "🧩", title: "MITRE ATT&CK Mapping", body: <p className="attack-mitre" style={{ fontSize: "13px" }}>{attack.mitre}</p> },
    { icon: "🛡", title: "Mitigation", body: <ListBlock items={attack.mitigation} /> },
    { icon: "🩹", title: "Remediation", body: <ListBlock items={attack.remediation} /> },
    { icon: "✅", title: "Prevention Best Practices", body: <ListBlock items={attack.prevention} /> },
    { icon: "🧰", title: "Tools Used for Detection", body: <ListBlock items={attack.tools} /> },
    {
      icon: "📚",
      title: "References",
      body: (
        <ul className="ref-list">
          {attack.references.map((r) => (
            <li key={r}>{r}</li>
          ))}
        </ul>
      ),
    },
  ];

  return (
    <section className={`view${hidden ? " hidden" : ""}`} data-view-section="detail">
      <button className="back-btn" onClick={(e) => { addRipple(e); onBack(); }}>‹ Back to Category</button>

      <div className="detail-panel">
        <div className="detail-hero">
          <div className="detail-hero-top">
            <div>
              <div className="detail-badges" style={{ marginBottom: "10px" }}>
                <Badge severity={attack.severity} />
                <span className="badge" style={{ background: "rgba(20,22,42,0.05)", color: "var(--text-dim)" }}>
                  {category.icon} {category.title}
                </span>
              </div>
              <h1 className="detail-name">{attack.name}</h1>
              <p className="detail-desc">{attack.description}</p>
              <span className="detail-mitre-chip">MITRE: {attack.mitre}</span>
            </div>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "14px" }}>
              {isAdmin && (
                <div style={{ display: "flex", gap: "8px" }}>
                  <button className="btn btn-primary btn-sm" onClick={() => onEditTemplate(category.id, attack)}>
                    ✏️ Edit Template
                  </button>
                  <button className="btn btn-danger btn-sm" onClick={() => onDeleteTemplate(category.id, attack)}>
                    🗑️ Delete
                  </button>
                </div>
              )}
              <div style={{ minWidth: "180px" }}>
                <span style={{ fontSize: "11px", color: "var(--text-faint)", fontFamily: "var(--font-mono)" }}>
                  RISK LEVEL — {attack.risk.toUpperCase()}
                </span>
                <div className="severity-meter">
                  <div className="severity-track">
                    <div
                      className="severity-fill"
                      style={{ width: `${severityPct(attack.risk)}%`, background: SEVERITY_COLOR[attack.risk] || "var(--primary)" }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <Accordion sections={sections} />
      </div>
    </section>
  );
}
