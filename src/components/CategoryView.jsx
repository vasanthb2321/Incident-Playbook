import { addRipple } from "../utils/ripple.js";
import Badge from "./Badge.jsx";

export default function CategoryView({
  hidden,
  category,
  onBack,
  onOpenDetail,
  isAdmin,
  onEditCategory,
  onDeleteCategory,
  onAddTemplate,
  onEditTemplate,
  onDeleteTemplate,
}) {
  if (!category) return <section className={`view${hidden ? " hidden" : ""}`} data-view-section="category" />;

  return (
    <section className={`view${hidden ? " hidden" : ""}`} data-view-section="category">
      <button className="back-btn" onClick={(e) => { addRipple(e); onBack(); }}>‹ Back to Dashboard</button>

      <div className="view-header category-header">
        <div className="category-header-flex">
          <div className="cat-icon-lg">{category.icon}</div>
          <div>
            <h1 className="view-title">
              {category.title}
              {isAdmin && (
                <>
                  <button className="inline-edit-btn" title="Edit category" onClick={() => onEditCategory(category)}>
                    ✏️
                  </button>
                  <button
                    className="inline-edit-btn inline-delete-btn"
                    title="Delete category"
                    onClick={() => onDeleteCategory(category)}
                  >
                    🗑️
                  </button>
                </>
              )}
            </h1>
            <p className="view-subtitle">{category.description} · {category.attacks.length} tracked techniques</p>
          </div>
        </div>
        {isAdmin && (
          <button className="btn btn-primary btn-sm" onClick={() => onAddTemplate(category.id)}>
            ➕ Add Attack Template
          </button>
        )}
      </div>

      <div className="attack-grid">
        {category.attacks.map((a, i) => (
          <article
            key={a.id}
            className="attack-card"
            style={{ animationDelay: `${i * 0.04}s` }}
            onClick={(e) => { addRipple(e); onOpenDetail(category.id, a.id); }}
          >
            {isAdmin && (
              <div className="card-admin-actions">
                <button
                  className="card-edit-btn"
                  title="Edit template"
                  onClick={(e) => {
                    e.stopPropagation();
                    onEditTemplate(category.id, a);
                  }}
                >
                  ✏️
                </button>
                <button
                  className="card-delete-btn"
                  title="Delete template"
                  onClick={(e) => {
                    e.stopPropagation();
                    onDeleteTemplate(category.id, a);
                  }}
                >
                  🗑️
                </button>
              </div>
            )}
            <div className="attack-card-top">
              <h4 className="attack-name">{a.name}</h4>
              <Badge severity={a.severity} />
            </div>
            <p className="attack-desc">{a.description}</p>
            <div className="attack-card-foot">
              <span className="attack-mitre">{(a.mitre || "").split("–")[0].trim()}</span>
              <span className="category-arrow">→</span>
            </div>
          </article>
        ))}

        {category.attacks.length === 0 && (
          <div className="empty-state">
            No attack templates yet in this category.
            {isAdmin && ' Click "Add Attack Template" above to create the first one.'}
          </div>
        )}
      </div>
    </section>
  );
}
