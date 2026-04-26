import React from 'react';
import type { ReviewCategory, ReviewLane, ReviewRisk, ReviewSession } from '../data/mockData';
import { CheckCheck, Layers3, PauseCircle, Rows3, ShieldAlert } from 'lucide-react';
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
  session: ReviewSession;
}

const CATEGORY_LABELS: Record<ReviewCategory, string> = {
  stage_change: 'Stage',
  problem_framing: 'Problem',
  readiness_constraint: 'Readiness',
  stakeholder: 'Stakeholder',
  commitment: 'Commitment',
  engagement_recommendation: 'Engagement',
  handoff_refresh: 'Handoff',
  ambiguous_match: 'Match',
  conflict_resolution: 'Conflict',
  outbound_draft: 'Draft',
};

const LANE_LABELS: Record<ReviewLane, string> = {
  needs_approval: 'Needs approval',
  ready_to_act: 'Ready',
  blocked: 'Blocked',
  ambiguous: 'Ambiguous',
};

const RISK_LABELS: Record<ReviewRisk, string> = {
  high: 'High impact',
  medium: 'Medium',
  low: 'Low risk',
};

export const ApprovalQueueCard: React.FC<Props> = ({ session }) => {
  const [batchStatus, setBatchStatus] = React.useState<'pending' | 'approved' | 'deferred'>('pending');

  const highImpact = session.suggestions.filter(item => item.risk === 'high' || item.risk === 'medium');
  const batchable = session.suggestions.filter(item => item.batchable);

  return (
    <div className="approval-queue-card">
      <div className="approval-queue-header">
        <div>
          <div className="review-summary-label">
            <Rows3 size={12} /> Your review queue
          </div>
          <div className="approval-queue-title">{session.suggestions.length} updates to review</div>
        </div>
        <div className="approval-queue-meta">
          {highImpact.length} high-impact · {batchable.length} safe to batch
        </div>
      </div>

      <div className="approval-queue-section">
        <div className="approval-queue-section-title">
          <ShieldAlert size={12} /> Review individually
        </div>
        <div className="approval-queue-list">
          {highImpact.map((item) => (
            <div key={item.id} className="approval-queue-row">
              <div>
                <div className="approval-queue-row-title">
                  <AccountLink accountSlug={ACCOUNT_SLUG_MAP[item.accountName] || ''}>
                    {item.accountName}
                  </AccountLink>
                  {' '}· {item.title}
                </div>
                <div className="approval-queue-row-subtitle">
                  {CATEGORY_LABELS[item.category]} · {RISK_LABELS[item.risk]}
                </div>
              </div>
              <span className={`approval-queue-pill lane-${item.lane}`}>{LANE_LABELS[item.lane]}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="approval-queue-section">
        <div className="approval-queue-section-title">
          <Layers3 size={12} /> Low-risk factual updates
        </div>
        <div className="approval-queue-list">
          {batchable.map((item) => (
            <div key={item.id} className="approval-queue-row">
              <div>
                <div className="approval-queue-row-title">
                  <AccountLink accountSlug={ACCOUNT_SLUG_MAP[item.accountName] || ''}>
                    {item.accountName}
                  </AccountLink>
                  {' '}· {item.title}
                </div>
                <div className="approval-queue-row-subtitle">{CATEGORY_LABELS[item.category]}</div>
              </div>
              <span className="approval-queue-pill lane-needs_approval">Batchable</span>
            </div>
          ))}
        </div>

        <div className="approval-queue-actions">
          {batchStatus === 'pending' && (
            <>
              <button className="btn btn-primary" onClick={() => setBatchStatus('approved')}>
                <CheckCheck size={13} /> Approve all low-risk
              </button>
              <button className="btn btn-secondary" onClick={() => setBatchStatus('deferred')}>
                <PauseCircle size={13} /> Defer batch
              </button>
            </>
          )}
          {batchStatus === 'approved' && (
            <div className="approval-queue-result success">Low-risk batch approved. Nothing changed without your say-so.</div>
          )}
          {batchStatus === 'deferred' && (
            <div className="approval-queue-result muted">Batch deferred. Nothing was changed.</div>
          )}
        </div>
      </div>
    </div>
  );
};
