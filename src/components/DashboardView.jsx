import { addRipple } from "../utils/ripple.js";

export default function DashboardView({
  hidden,
  categories,
  onOpenCategory,
  isAdmin,
  onAddCategory,
  onEditCategory,
  onDeleteCategory,
}) {
  return (
    <section className={`view${hidden ? " hidden" : ""}`} data-view-section="dashboard">
      <div className="view-header">
        <div>
          <h1 className="view-title">Security Response Playbook</h1>
          <p className="view-subtitle">Explore attack-specific response procedures, mitigation strategies, remediation actions, and prevention guidance across the security environment.</p>
        </div>
      </div>

      <div className="section-heading" id="categories">
        <h2>Cyber Attack Categories</h2>
        <span className="section-heading-count">{categories.length} categories</span>
        {isAdmin && (
          <button className="btn btn-primary btn-sm section-heading-action" onClick={onAddCategory}>
            ➕ Add New Category
          </button>
        )}
      </div>

      <div className="category-grid">
        {categories.map((cat, i) => (
          <article
            key={cat.id}
            className="category-card"
            style={{ animationDelay: `${i * 0.05}s` }}
            onClick={(e) => {
              addRipple(e);
              onOpenCategory(cat.id);
            }}
          >
            {isAdmin && (
              <div className="card-admin-actions">
                <button
                  className="card-edit-btn"
                  title="Edit category"
                  onClick={(e) => {
                    e.stopPropagation();
                    onEditCategory(cat);
                  }}
                >
                  ✏️
                </button>
                <button
                  className="card-delete-btn"
                  title="Delete category"
                  onClick={(e) => {
                    e.stopPropagation();
                    onDeleteCategory(cat);
                  }}
                >
                  🗑️
                </button>
              </div>
            )}
            <div className="category-icon">{cat.icon}</div>
            <h3 className="category-title">{cat.title}</h3>
            <p className="category-desc">{cat.description}</p>
            <div className="category-footer">
              <span className="category-count">{cat.attacks.length} techniques tracked</span>
              <span className="category-arrow">→</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
