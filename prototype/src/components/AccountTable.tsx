import React from 'react';
import type { Account } from '../data/mockData';
import { STAGE_CONFIG } from '../data/mockData';
import { AccountLink } from './NavigationContext';

interface Props {
  accounts: Account[];
  caption?: string;
}

export const AccountTable: React.FC<Props> = ({ accounts, caption }) => {
  const statusEmoji = (flag: string) =>
    flag === 'cold' ? '🔴' : flag === 'stale' ? '🟡' : flag === 'warm' ? '🟡' : '🟢';

  return (
    <div className="account-table-wrapper">
      {caption && (
        <div style={{
          padding: 'var(--space-md) var(--space-lg)',
          fontSize: 'var(--font-size-xs)',
          color: 'var(--text-muted)',
          textTransform: 'uppercase',
          letterSpacing: '0.06em',
          borderBottom: '1px solid var(--border)',
          background: 'var(--bg-elevated)',
        }}>
          {caption}
        </div>
      )}
      <table className="account-table">
        <thead>
          <tr>
            <th>Account</th>
            <th>Stage</th>
            <th>Status</th>
            <th>Problem</th>
            <th>Readiness</th>
            <th>Sell First</th>
          </tr>
        </thead>
        <tbody>
          {accounts.map((acc) => (
            <tr key={acc.id}>
              <td style={{ fontWeight: 500 }}>
                <AccountLink accountSlug={acc.slug}>
                  {acc.name}
                </AccountLink>
              </td>
              <td>
                <span className={`tag tag-stage ${acc.stage}`}>
                  {STAGE_CONFIG[acc.stage].label}
                </span>
              </td>
              <td>
                <span className={`tag tag-status ${acc.statusFlag}`}>
                  {statusEmoji(acc.statusFlag)} {acc.daysSilent}d
                </span>
              </td>
              <td className="account-table-cell account-table-problem">
                <div>{acc.opportunity.businessProblem.summary}</div>
                {acc.opportunity.businessProblem.citations[0] && (
                  <span className="citation" style={{ marginTop: 6, display: 'inline-flex' }}>
                    [{acc.opportunity.businessProblem.citations[0].id}]
                    <span className="citation-tooltip">
                      {acc.opportunity.businessProblem.citations[0].quote}
                    </span>
                  </span>
                )}
              </td>
              <td className="account-table-cell">
                <div className={`opportunity-pill readiness ${acc.opportunity.readiness.level}`}>
                  {acc.opportunity.readiness.label}
                </div>
                <div className="account-table-subcopy">{acc.opportunity.readiness.nextMilestone}</div>
              </td>
              <td className="account-table-cell">
                <div>{acc.opportunity.recommendedEngagement.firstSell}</div>
                <div className="account-table-subcopy">{acc.opportunity.recommendedEngagement.label}</div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
