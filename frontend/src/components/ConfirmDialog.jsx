import './ConfirmDialog.css';

export default function ConfirmDialog({ isOpen, studentName, onConfirm, onCancel }) {
  if (!isOpen) return null;

  return (
    <div className="dialog-overlay" onClick={onCancel}>
      <div className="dialog-card" onClick={(e) => e.stopPropagation()}>
        <div className="dialog-icon">🗑️</div>
        <h3>Delete Student</h3>
        <p>
          Are you sure you want to delete <strong>{studentName}</strong>?
          This action cannot be undone.
        </p>
        <div className="dialog-actions">
          <button className="btn-cancel" onClick={onCancel}>Cancel</button>
          <button className="btn-delete" onClick={onConfirm}>Delete</button>
        </div>
      </div>
    </div>
  );
}
