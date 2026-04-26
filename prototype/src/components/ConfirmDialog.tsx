import React from 'react';
import { AlertTriangle, Check, X } from 'lucide-react';
import type { ConfirmDialog as ConfirmDialogType } from '../data/mockData';

interface Props {
  dialog: ConfirmDialogType;
  onConfirm?: () => void;
  onCancel?: () => void;
}

export const ConfirmDialog: React.FC<Props> = ({ dialog, onConfirm, onCancel }) => {
  const [resolved, setResolved] = React.useState<'confirmed' | 'cancelled' | null>(null);

  if (resolved === 'confirmed') {
    return (
      <div className="confirm-dialog" style={{ borderColor: 'var(--color-success)', opacity: 0.7 }}>
        <div className="confirm-dialog-title" style={{ color: 'var(--color-success)' }}>
          <Check size={16} /> Confirmed
        </div>
      </div>
    );
  }
  if (resolved === 'cancelled') return null;

  return (
    <div className="confirm-dialog">
      <div className="confirm-dialog-title">
        <AlertTriangle size={16} /> {dialog.title}
      </div>
      <div className="confirm-dialog-body">{dialog.body}</div>
      <div className="confirm-dialog-actions">
        <button
          className="btn btn-danger"
          onClick={() => { setResolved('confirmed'); onConfirm?.(); }}
        >
          <Check size={13} /> {dialog.confirmLabel}
        </button>
        <button
          className="btn btn-secondary"
          onClick={() => { setResolved('cancelled'); onCancel?.(); }}
        >
          <X size={13} /> {dialog.cancelLabel}
        </button>
      </div>
    </div>
  );
};
