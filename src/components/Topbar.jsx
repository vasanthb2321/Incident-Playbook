import Clock from "./Clock.jsx";
import SearchBar from "./SearchBar.jsx";

export default function Topbar({
  breadcrumb,
  onBreadcrumbClick,
  onMobileMenuToggle,
  onSearchSelect,
  theme,
  onToggleTheme,
  categories,
  isAdmin,
  onAdminLoginClick,
  onAdminLogout,
}) {
  return (
    <header className="topbar">
      <div className="topbar-left">
        <button className="mobile-menu-btn" aria-label="Toggle menu" onClick={onMobileMenuToggle}>☰</button>
        <nav className="breadcrumb">
          {breadcrumb.map((crumb, i) => (
            <span key={i}>
              {i > 0 && <span className="crumb-sep">/</span>}
              <span
                className={`crumb${i === breadcrumb.length - 1 ? " active" : ""}`}
                onClick={() => crumb.target && onBreadcrumbClick(crumb.target)}
              >
                {crumb.label}
              </span>
            </span>
          ))}
        </nav>
      </div>

      <SearchBar categories={categories} onSelect={onSearchSelect} />

      <div className="topbar-right">
        {isAdmin ? (
          <div className="admin-controls">
            <span className="admin-badge" title="Admin Mode is active">🛡 Admin Mode</span>
            <button className="btn btn-ghost btn-sm" onClick={onAdminLogout}>Logout</button>
          </div>
        ) : (
          <button className="btn btn-outline btn-sm" onClick={onAdminLoginClick}>🔒 Admin Login</button>
        )}
        <button className="theme-toggle" aria-label="Toggle dark mode" title="Toggle dark mode" onClick={onToggleTheme}>
          {theme === "dark" ? "☀" : "🌙"}
        </button>
        <Clock />
      </div>
    </header>
  );
}
