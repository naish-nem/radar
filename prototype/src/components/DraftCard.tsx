import React from 'react';
import type { DraftCard as DraftCardType } from '../data/mockData';
import { Mail, CheckCircle, Pencil, X, Shield } from 'lucide-react';
import { AccountLink } from './NavigationContext';

// Map account name → slug for linking
const ACCOUNT_SLUG_MAP: Record<string, string> = {
  'Acme Corp': 'acme-corp',
  'Zenith Corp': 'zenith-corp',
  'Harper Industries': 'harper-industries',
  'Fieldstone Partners': 'fieldstone-partners',
  'Meadowlark': 'meadowlark',
  'Crestline Digital': 'crestline-digital',
  'Northwind Solutions': 'northwind-solutions',
};

interface Props {
  draft: DraftCardType;
  onSend?: () => void;
  onEdit?: () => void;
  onDismiss?: () => void;
}

export const DraftCard: React.FC<Props> = ({ draft, onSend, onEdit, onDismiss }) => {
  const [status, setStatus] = React.useState<'pending' | 'confirming' | 'sent' | 'dismissed'>('pending');
  const [editing, setEditing] = React.useState(false);
  const [body, setBody] = React.useState(draft.body);

  const accountSlug = ACCOUNT_SLUG_MAP[draft.account] || '';

  if (status === 'sent') {
    return (
      <div className="draft-card" style={{ borderLeftColor: 'var(--color-success)', opacity: 0.7 }}>
        <div className="draft-card-header">
          <span className="draft-card-label" style={{ color: 'var(--color-success)' }}>
            <CheckCircle size={12} /> Sent
          </span>
        </div>
        <div className="draft-card-subject">
          <strong>{draft.subject}</strong>
        </div>
      </div>
    );
  }

  if (status === 'dismissed') return null;

  return (
    <div className="draft-card">
      <div className="draft-card-header">
        <span className="draft-card-label">
          <Mail size={12} /> Draft —{' '}
          <AccountLink accountSlug={accountSlug}>
            {draft.account}
          </AccountLink>
        </span>
        <span className="draft-card-confidence" title={`Confidence: ${(draft.confidence * 100).toFixed(0)}%`}>
          <Shield size={10} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 3 }} />
          conf {draft.confidence.toFixed(2)}
        </span>
      </div>

      <div className="draft-card-subject">
        Subject: <strong>{draft.subject}</strong>
      </div>

      {!editing ? (
        <div className="draft-card-body">{body}</div>
      ) : (
        <div className="draft-card-body">
          <textarea
            className="suggested-update-editor"
            value={body}
            onChange={(event) => setBody(event.target.value)}
            rows={8}
          />
        </div>
      )}

      <div className="draft-card-reasoning">
        {draft.reasoning}
        {draft.citations.length > 0 && (
          <span style={{ marginLeft: 8 }}>
            Sources: {draft.citations.map((c, i) => (
              <span key={i} className="citation" style={{ marginLeft: 4 }}>
                [{c.id}]
                <span className="citation-tooltip">{c.quote}</span>
              </span>
            ))}
          </span>
        )}
      </div>

      {status === 'confirming' && (
        <div className="suggested-update-confirm">
          <div>Sending email is irreversible. Confirm send to move this from review into action.</div>
          <div className="draft-card-actions" style={{ paddingLeft: 0, paddingRight: 0 }}>
            <button
              className="btn btn-danger"
              onClick={() => { setStatus('sent'); onSend?.(); }}
            >
              <CheckCircle size={13} /> Confirm send
            </button>
            <button className="btn btn-secondary" onClick={() => setStatus('pending')}>
              <X size={13} /> Keep pending
            </button>
          </div>
        </div>
      )}

      <div className="draft-card-actions">
        {!editing ? (
          <>
            <button
              className="btn btn-primary"
              onClick={() => setStatus('confirming')}
            >
              <CheckCircle size={13} /> Send
            </button>
            <button className="btn btn-secondary" onClick={() => { setEditing(true); onEdit?.(); }}>
              <Pencil size={13} /> Edit
            </button>
            <button
              className="btn btn-ghost"
              onClick={() => { setStatus('dismissed'); onDismiss?.(); }}
            >
              <X size={13} /> Dismiss
            </button>
          </>
        ) : (
          <>
            <button className="btn btn-primary" onClick={() => setEditing(false)}>
              <CheckCircle size={13} /> Save draft
            </button>
            <button className="btn btn-secondary" onClick={() => { setEditing(false); setBody(draft.body); }}>
              <X size={13} /> Cancel edit
            </button>
          </>
        )}
      </div>
    </div>
  );
};
