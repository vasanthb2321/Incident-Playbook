import { useState } from "react";
import Modal from "./Modal.jsx";

export default function AdminLoginModal({ onClose, onLogin }) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const handleSubmit = (e) => {
    e.preventDefault();
    const ok = onLogin(password);
    if (!ok) {
      setError("Incorrect password. Please try again.");
      setPassword("");
    }
  };

  return (
    <Modal title="🔒 Admin Login" onClose={onClose}>
      <form className="form" onSubmit={handleSubmit}>
        <p className="form-hint">
          Enter the admin password to unlock category and template management.
        </p>
        <label className="form-field">
          <span className="form-label">Password</span>
          <div className="password-wrapper">
  <input
    type={showPassword ? "text" : "password"}
    className="form-input"
    autoFocus
    value={password}
    onChange={(e) => {
      setPassword(e.target.value);
      setError("");
    }}
    placeholder="Enter admin password"
  />

  <button
    type="button"
    className="password-toggle"
    onClick={() => setShowPassword(!showPassword)}
  >
    {showPassword ? "👁️‍🗨️" : "👁️"}
  </button>
</div>
        </label>
        {error && <div className="form-error">{error}</div>}
        <div className="form-actions">
          <button type="button" className="btn btn-ghost" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" className="btn btn-primary" disabled={!password}>
            Unlock Admin Mode
          </button>
        </div>
      </form>
    </Modal>
  );
}
