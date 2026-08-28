import { addRipple } from "../utils/ripple.js";

export default function Sidebar({ collapsed, mobileOpen, onToggleCollapse, onNavClick }) {
  const classes = ["sidebar"];
  if (collapsed) classes.push("collapsed");
  if (mobileOpen) classes.push("mobile-open");

  const handleNavClick = (e, scrollTarget) => {
    addRipple(e);
    onNavClick(scrollTarget);
  };

  return (
    <aside className={classes.join(" ")} id="sidebar">
      <div className="sidebar-brand">
        <div className="brand-mark">
          <img
            src="/logo.png"
            alt="Company logo"
            className="brand-svg"
            style={{ objectFit: "contain" }}
          />
        </div>
        <div className="brand-text">
          <span className="brand-name">Incident Response</span>
          <span className="brand-sub">Playbook</span>
        </div>
        <button className="sidebar-toggle" id="sidebarToggle" aria-label="Collapse sidebar" onClick={onToggleCollapse}>
          <span></span><span></span><span></span>
        </button>
      </div>
      <nav className="sidebar-nav" id="sidebarNav">
        <button className="nav-item active" data-view="dashboard" onClick={(e) => handleNavClick(e, null)}>
          <span className="nav-icon">▣</span><span className="nav-label">Dashboard</span>
        </button>
        <button className="nav-item active" data-view="dashboard" data-scroll="categories" onClick={(e) => handleNavClick(e, "categories")}>
          <span className="nav-icon">☰</span><span className="nav-label">Threat Categories</span>
        </button>
      </nav>
    </aside>
  );
}
