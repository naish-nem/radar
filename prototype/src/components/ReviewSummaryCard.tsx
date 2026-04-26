import React from 'react';
import type { ReviewSession } from '../data/mockData';
import { Activity, CheckCircle2, CircleAlert, Clock3, RefreshCw } from 'lucide-react';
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

export const ReviewSummaryCard: React.FC<Props> = ({ session }) => {
  const needsApproval = session.suggestions.filter(item => item.lane === 'needs_approval').length;

  return (
    <div className="review-summary-card">
      <div className="review-summary-header">
        <div>
          <div className="review-summary-label">
            <RefreshCw size={12} /> Since you were last here
          </div>
          <div className="review-summary-title">Since {session.since}</div>
        </div>
        <div className="review-summary-meta">Here's what happened while you were away.</div>
      </div>

      <div className="review-summary-stats">
        <div className="review-summary-stat">
          <div className="review-summary-stat-value">{session.observedCount}</div>
          <div className="review-summary-stat-label">New events</div>
        </div>
        <div className="review-summary-stat">
          <div className="review-summary-stat-value">{session.changedAccounts.length}</div>
          <div className="review-summary-stat-label">Accounts touched</div>
        </div>
        <div className="review-summary-stat">
          <div className="review-summary-stat-value">{needsApproval}</div>
          <div className="review-summary-stat-label">Need your call</div>
        </div>
        <div className="review-summary-stat">
          <div className="review-summary-stat-value">{session.readyToAct.length}</div>
          <div className="review-summary-stat-label">Ready to go</div>
        </div>
      </div>

      <div className="review-summary-grid">
        <div className="review-summary-panel">
          <div className="review-summary-panel-title">
            <Activity size={12} /> What changed
          </div>
          <div className="review-summary-list">
            {session.changedAccounts.map((account) => (
              <div key={account} className="review-summary-list-item">
                <AccountLink accountSlug={ACCOUNT_SLUG_MAP[account] || ''}>
                  {account}
                </AccountLink>
              </div>
            ))}
          </div>
        </div>

        <div className="review-summary-panel">
          <div className="review-summary-panel-title">
            <CheckCircle2 size={12} /> Ready to act on
          </div>
          <div className="review-summary-list">
            {session.readyToAct.map((item) => (
              <div key={item.id} className="review-summary-list-item">
                <AccountLink accountSlug={ACCOUNT_SLUG_MAP[item.accountName] || ''}>
                  <strong>{item.accountName}</strong>
                </AccountLink>: {item.title}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="review-summary-grid">
        <div className="review-summary-panel">
          <div className="review-summary-panel-title">
            <Clock3 size={12} /> Blocked
          </div>
          <div className="review-summary-list">
            {session.blocked.map((item) => (
              <div key={item.id} className="review-summary-list-item">
                <AccountLink accountSlug={ACCOUNT_SLUG_MAP[item.accountName] || ''}>
                  <strong>{item.accountName}</strong>
                </AccountLink>: {item.title}
              </div>
            ))}
          </div>
        </div>

        <div className="review-summary-panel">
          <div className="review-summary-panel-title">
            <CircleAlert size={12} /> Ambiguous
          </div>
          <div className="review-summary-list">
            {session.ambiguous.map((item) => (
              <div key={item.id} className="review-summary-list-item">
                <AccountLink accountSlug={ACCOUNT_SLUG_MAP[item.accountName] || ''}>
                  <strong>{item.accountName}</strong>
                </AccountLink>: {item.title}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
