import React from 'react';
import type { ReviewCategory, ReviewLane, ReviewRisk, SuggestedUpdate } from '../data/mockData';
import { ArrowRightLeft, Check, Clock3, Pencil, ShieldAlert, X } from 'lucide-react';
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
  suggestion: SuggestedUpdate;
}

const CATEGORY_LABELS: Record<ReviewCategory, string> = {
  stage_change: 'Stage change',
  problem_framing: 'Problem framing',
  readiness_constraint: 'Readiness / constraint',
  stakeholder: 'Stakeholder update',
  commitment: 'Commitment',
  engagement_recommendation: 'Engagement recommendation',
  handoff_refresh: 'Handoff refresh',
  ambiguous_match: 'Ambiguous match',
  conflict_resolution: 'Conflict resolution',
  outbound_draft: 'Outbound draft',
};

const RISK_LABELS: Record<ReviewRisk, string> = {
  high: 'High impact',
  medium: 'Medium impact',
  low: 'Low risk',
};

const LANE_LABELS: Record<ReviewLane, string> = {
  needs_approval: 'Needs approval',
  ready_to_act: 'Ready',
  blocked: 'Blocked',
  ambiguous: 'Ambiguous',
};

export const SuggestedUpdateCard: React.FC<Props> = ({ suggestion }) => {
  const [status, setStatus] = React.useState<'pending' | 'confirming' | 'approved' | 'edited' | 'rejected' | 'deferred'>('pending');
  const [editing, setEditing] = React.useState(false);
  const [editedProposal, setEditedProposal] = React.useState(suggestion.proposedMeaning);

  const accountSlug = ACCOUNT_SLUG_MAP[suggestion.accountName] || '';

  if (status !== 'pending' && status !== 'confirming') {
    const label = status === 'approved'
      ? 'Approved'
      : status === 'edited'
        ? 'Edited + approved'
        : status === 'rejected'
          ? 'Rejected'
          : 'Deferred';

    return (
      <div className="suggested-update-card" style={{ opacity: 0.75 }}>
        <div className="suggested-update-header">
          <div>
            <div className="review-summary-label">{CATEGORY_LABELS[suggestion.category]}</div>
            <div className="suggested-update-title">
              <AccountLink accountSlug={accountSlug}>{suggestion.accountName}</AccountLink>
              {' '}· {suggestion.title}
            </div>
          </div>
          <span className={`approval-queue-pill lane-${suggestion.lane}`}>{label}</span>
        </div>
        <div className="suggested-update-proposal">
          {status === 'edited' ? editedProposal : suggestion.proposedMeaning}
        </div>
      </div>
    );
  }

  return (
    <div className="suggested-update-card">
      <div className="suggested-update-header">
        <div>
          <div className="review-summary-label">{CATEGORY_LABELS[suggestion.category]}</div>
          <div className="suggested-update-title">
            <AccountLink accountSlug={accountSlug}>{suggestion.accountName}</AccountLink>
            {' '}· {suggestion.title}
          </div>
        </div>
        <div className="suggested-update-badges">
          <span className={`approval-queue-pill lane-${suggestion.lane}`}>{LANE_LABELS[suggestion.lane]}</span>
          <span className={`approval-queue-pill risk-${suggestion.risk}`}>{RISK_LABELS[suggestion.risk]}</span>
        </div>
      </div>

      <div className="suggested-update-panel">
        <div className="suggested-update-panel-title">What Radar noticed</div>
        <div className="suggested-update-evidence-list">
          {suggestion.observedEvidence.map((item, index) => (
            <div key={`${item.label}-${index}`} className="suggested-update-evidence-item">
              <div className="suggested-update-evidence-top">
                <span className="suggested-update-evidence-source">{item.source}</span>
                <span className="suggested-update-evidence-label">{item.label}</span>
              </div>
              <div className="suggested-update-evidence-detail">{item.detail}</div>
              <div className="review-summary-meta">
                Sources:
                {item.citations.map((citation, citationIndex) => (
                  <span key={`${citation.id}-${citationIndex}`} className="citation" style={{ marginLeft: 6 }}>
                    [{citation.id}]
                    <span className="citation-tooltip">{citation.quote}</span>
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="suggested-update-panel">
        <div className="suggested-update-panel-title">What Radar thinks this means</div>
        {!editing ? (
          <div className="suggested-update-proposal">{suggestion.proposedMeaning}</div>
        ) : (
          <textarea
            className="suggested-update-editor"
            value={editedProposal}
            onChange={(event) => setEditedProposal(event.target.value)}
            rows={5}
          />
        )}
      </div>

      <div className="suggested-update-panel">
        <div className="suggested-update-panel-title">
          <ArrowRightLeft size={12} /> What would change
        </div>
        <div className="suggested-update-diff-list">
          {suggestion.diffs.map((diff) => (
            <div key={diff.field} className="suggested-update-diff-row">
              <div className="suggested-update-diff-field">{diff.field}</div>
              <div className="suggested-update-diff-values">
                <div className="suggested-update-diff-before">{diff.before}</div>
                <div className="suggested-update-diff-arrow">→</div>
                <div className="suggested-update-diff-after">{diff.after}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="suggested-update-footer">
        <div className="suggested-update-rationale">
          <ShieldAlert size={12} /> {suggestion.rationale}
        </div>
        <div className="suggested-update-rationale muted">Recommended action: {suggestion.recommendedAction}</div>
      </div>

      {status === 'confirming' && (
        <div className="suggested-update-confirm">
          <div>This action is flagged as irreversible. Confirm before Radar treats it as approved.</div>
          <div className="draft-card-actions" style={{ paddingLeft: 0, paddingRight: 0 }}>
            <button className="btn btn-danger" onClick={() => setStatus('approved')}>
              <Check size={13} /> Confirm approve
            </button>
            <button className="btn btn-secondary" onClick={() => setStatus('pending')}>
              <Clock3 size={13} /> Keep pending
            </button>
          </div>
        </div>
      )}

      <div className="draft-card-actions">
        {!editing ? (
          <>
            <button
              className="btn btn-primary"
              onClick={() => {
                if (suggestion.irreversible) {
                  setStatus('confirming');
                  return;
                }
                setStatus('approved');
              }}
            >
              <Check size={13} /> Approve
            </button>
            <button className="btn btn-secondary" onClick={() => setEditing(true)}>
              <Pencil size={13} /> Edit
            </button>
            <button className="btn btn-danger" onClick={() => setStatus('rejected')}>
              <X size={13} /> Reject
            </button>
            <button className="btn btn-ghost" onClick={() => setStatus('deferred')}>
              <Clock3 size={13} /> Defer
            </button>
          </>
        ) : (
          <>
            <button className="btn btn-primary" onClick={() => { setEditing(false); setStatus('edited'); }}>
              <Check size={13} /> Save edit + approve
            </button>
            <button className="btn btn-secondary" onClick={() => { setEditing(false); setEditedProposal(suggestion.proposedMeaning); }}>
              <X size={13} /> Cancel edit
            </button>
          </>
        )}
      </div>
    </div>
  );
};
