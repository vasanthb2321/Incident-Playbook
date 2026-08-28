import Modal from "./Modal.jsx";

export default function ConfirmDialog({ title, message, confirmLabel = "Delete", onConfirm, onCancel }) {
  return (
    <Modal title={title} onClose={onCancel}>
      <div className="form">
        <p className="confirm-message">{message}</p>
        <div className="form-actions">
          <button type="button" className="btn btn-ghost" onClick={onCancel}>
            Cancel
          </button>
          <button type="button" className="btn btn-danger" onClick={onConfirm}>
            🗑️ {confirmLabel}
          </button>
        </div>
      </div>
    </Modal>
  );
}
