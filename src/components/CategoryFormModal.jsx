import { useState } from "react";
import Modal from "./Modal.jsx";

const EMOJI_SUGGESTIONS = ["🛡️", "🦠", "🔐", "🌐", "📧", "💾", "☁️", "🕵️", "🧬", "⚔️", "🖥️", "📱", "🔑", "🚨", "🧩"];

export default function CategoryFormModal({ mode, initialData, onClose, onSave }) {
  const [title, setTitle] = useState(initialData?.title || "");
  const [description, setDescription] = useState(initialData?.description || "");
  const [icon, setIcon] = useState(initialData?.icon || "🛡️");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) {
      setError("Category name and description are required.");
      return;
    }
    onSave({
      title: title.trim(),
      description: description.trim(),
      icon: icon.trim() || "🛡️",
    });
  };

  return (
    <Modal title={mode === "edit" ? "✏️ Edit Category" : "➕ Add New Category"} onClose={onClose}>
      <form className="form" onSubmit={handleSubmit}>
        <label className="form-field">
          <span className="form-label">Category Name</span>
          <input
            className="form-input"
            autoFocus
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Cloud-Based Attacks"
          />
        </label>

        <label className="form-field">
          <span className="form-label">Description</span>
          <textarea
            className="form-textarea"
            rows={3}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Short summary of this attack category"
          />
        </label>

        <label className="form-field">
          <span className="form-label">Icon</span>
          <input
            className="form-input"
            value={icon}
            onChange={(e) => setIcon(e.target.value)}
            placeholder="Paste an emoji, e.g. 🛡️"
            maxLength={4}
          />
          <div className="emoji-suggestions">
            {EMOJI_SUGGESTIONS.map((em) => (
              <button
                type="button"
                key={em}
                className={`emoji-chip${icon === em ? " active" : ""}`}
                onClick={() => setIcon(em)}
              >
                {em}
              </button>
            ))}
          </div>
        </label>

        {mode === "add" && (
          <p className="form-hint">
            After creating the category, you'll be taken straight to it so you can add Attack Templates.
          </p>
        )}

        {error && <div className="form-error">{error}</div>}

        <div className="form-actions">
          <button type="button" className="btn btn-ghost" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" className="btn btn-primary">
            {mode === "edit" ? "Save Changes" : "Create Category"}
          </button>
        </div>
      </form>
    </Modal>
  );
}
