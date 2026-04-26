import React from 'react';
import type { Account } from '../data/mockData';
import { STAGE_CONFIG } from '../data/mockData';
import { Building2, User, DollarSign, Clock, Target, AlertCircle, Lightbulb, Gauge, ArrowRight } from 'lucide-react';
import { AccountLink } from './NavigationContext';

interface Props {
  account: Account;
}

export const AccountCard: React.FC<Props> = ({ account }) => {
  const stageConfig = STAGE_CONFIG[account.stage];
  const statusEmoji = account.statusFlag === 'cold' ? '🔴' : account.statusFlag === 'stale' ? '🟡' : account.statusFlag === 'warm' ? '🟡' : '🟢';

  return (
    <div className="account-card">
      <div className="account-card-header">
        <div>
          <div className="account-card-name">
            <Building2 size={16} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 6, opacity: 0.5 }} />
            <AccountLink accountSlug={account.slug}>
              {account.name}
            </AccountLink>
          </div>
          <div className="account-card-meta">
            <span className={`tag tag-stage ${account.stage}`}>{stageConfig.label}</span>
            <span className={`tag tag-status ${account.statusFlag}`}>
              {statusEmoji} {account.daysSilent}d silent
            </span>
            {account.stageConfidence < 1 && (
              <span className="tag" style={{ background: 'var(--bg-hover)', color: 'var(--text-tertiary)', fontFamily: 'var(--font-mono)' }}>
                conf {account.stageConfidence.toFixed(2)}
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="account-card-body">
        <p style={{ color: 'var(--text-secondary)', marginBottom: 'var(--space-lg)', lineHeight: 1.7 }}>
          {account.compiledTruth}
        </p>

        <div className="account-card-opportunity">
          <div className="account-card-opportunity-title">
            <Lightbulb size={10} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 4 }} />
            Opportunity shape
          </div>
          <div className="account-card-opportunity-grid">
            <div className="account-card-opportunity-item">
              <span className="account-card-field-label">
                <Target size={10} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 3 }} />
                Problem
              </span>
              <span className="account-card-field-value">{account.opportunity.businessProblem.summary}</span>
            </div>
            <div className="account-card-opportunity-item">
              <span className="account-card-field-label">
                <Gauge size={10} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 3 }} />
                Readiness
              </span>
              <span className="account-card-field-value">
                {account.opportunity.readiness.label} · {account.opportunity.readiness.nextMilestone}
              </span>
            </div>
            <div className="account-card-opportunity-item">
              <span className="account-card-field-label">
                <ArrowRight size={10} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 3 }} />
                Sell First
              </span>
              <span className="account-card-field-value">{account.opportunity.recommendedEngagement.firstSell}</span>
            </div>
          </div>
        </div>

        <div className="account-card-grid">
          <div className="account-card-field">
            <span className="account-card-field-label">
              <User size={10} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 3 }} />
              Champion
            </span>
            <span className="account-card-field-value">{account.champion} ({account.championRole})</span>
          </div>
          <div className="account-card-field">
            <span className="account-card-field-label">
              <Target size={10} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 3 }} />
              Decision Makers
            </span>
            <span className="account-card-field-value">{account.decisionMakers.join(', ')}</span>
          </div>
          <div className="account-card-field">
            <span className="account-card-field-label">
              <DollarSign size={10} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 3 }} />
              Budget
            </span>
            <span className="account-card-field-value">{account.budget || 'Not discussed'}</span>
          </div>
          <div className="account-card-field">
            <span className="account-card-field-label">
              <Clock size={10} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 3 }} />
              Last Contact
            </span>
            <span className="account-card-field-value">{account.lastContact}</span>
          </div>
        </div>

        {account.openThreads.length > 0 && (
          <div className="account-card-threads">
            <div className="account-card-threads-title">
              <AlertCircle size={10} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 4 }} />
              Open Threads
            </div>
            {account.openThreads.map((thread, i) => (
              <div key={i} className="thread-item">
                <div>
                  <strong style={{ color: 'var(--text-primary)', fontWeight: 500 }}>{thread.title}</strong>
                  <div style={{ color: 'var(--text-tertiary)', fontSize: 'var(--font-size-xs)', marginTop: 2 }}>
                    {thread.detail}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        <div style={{ marginTop: 'var(--space-md)', fontSize: 'var(--font-size-xs)', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
          Source: {account.stageSource}
        </div>
      </div>
    </div>
  );
};
