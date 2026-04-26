import React, { useState } from 'react';
import {
  ACCOUNTS,
  STAGE_CONFIG,
  RETURN_REVIEW,
  AUDIT_EVENTS,
} from '../data/mockData';
import type { Account, Stage } from '../data/mockData';
import {
  ChevronDown,
  ChevronRight,
  Clock,
  AlertCircle,
  Mail,
  FileText,
  Zap,
  ArrowUp,
  TrendingUp,
  Users,
} from 'lucide-react';
import { AccountLink, useNavigation } from './NavigationContext';

// ─── Helpers ───
function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
}

function relativeTime(dateStr: string): string {
  const now = new Date();
  const date = new Date(dateStr.replace(' ', 'T'));
  const diffMs = now.getTime() - date.getTime();
  const diffMin = Math.floor(diffMs / 60000);
  const diffHr = Math.floor(diffMin / 60);
  const diffDay = Math.floor(diffHr / 24);

  if (diffMin < 1) return 'Just now';
  if (diffMin < 60) return `${diffMin}m ago`;
  if (diffHr < 24) return `${diffHr}h ago`;
  if (diffDay === 1) return 'Yesterday';
  if (diffDay < 7) return `${diffDay}d ago`;
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

// ─── Pipeline Stage ───
const PIPELINE_STAGES: Stage[] = ['lead', 'qualified', 'discovery', 'proposal', 'negotiation', 'closed_won'];

const PipelineFunnel: React.FC = () => {
  const [expanded, setExpanded] = useState<Stage | null>(null);

  const accountsByStage = PIPELINE_STAGES.reduce<Record<Stage, Account[]>>((acc, stage) => {
    acc[stage] = ACCOUNTS.filter(a => a.stage === stage);
    return acc;
  }, {} as Record<Stage, Account[]>);

  return (
    <div className="pipeline-funnel">
      <div className="pipeline-stages">
        {PIPELINE_STAGES.map((stage) => {
          const count = accountsByStage[stage].length;
          const isExpanded = expanded === stage;
          const config = STAGE_CONFIG[stage];

          return (
            <div key={stage} className="pipeline-stage-group">
              <button
                className={`pipeline-stage ${stage} ${isExpanded ? 'expanded' : ''} ${count === 0 ? 'empty' : ''}`}
                onClick={() => setExpanded(isExpanded ? null : stage)}
              >
                <span className="pipeline-stage-label">{config.label}</span>
                <span className="pipeline-stage-count">{count}</span>
                {count > 0 && (
                  <span className="pipeline-stage-chevron">
                    {isExpanded ? <ChevronDown size={10} /> : <ChevronRight size={10} />}
                  </span>
                )}
              </button>
              {isExpanded && count > 0 && (
                <div className="pipeline-stage-accounts">
                  {accountsByStage[stage].map(acc => {
                    const statusEmoji = acc.statusFlag === 'cold' ? '🔴' : acc.statusFlag === 'stale' ? '🟡' : acc.statusFlag === 'warm' ? '🟡' : '🟢';
                    return (
                      <AccountLink key={acc.id} accountSlug={acc.slug}>
                        <div className="pipeline-account-row">
                          <span className="pipeline-account-name">{acc.name}</span>
                          <span className="pipeline-account-status">
                            {statusEmoji} {acc.daysSilent}d
                          </span>
                        </div>
                      </AccountLink>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

// ─── Attention List ───
const AttentionList: React.FC = () => {
  const needsAttention = ACCOUNTS
    .filter(a => {
      if (['closed_won', 'closed_lost', 'dormant'].includes(a.stage)) return false;
      const config = STAGE_CONFIG[a.stage];
      return config.sla !== null && a.daysSilent > config.sla;
    })
    .sort((a, b) => b.daysSilent - a.daysSilent);

  if (needsAttention.length === 0) return null;

  return (
    <div className="dashboard-section">
      <div className="dashboard-section-title">
        <AlertCircle size={14} />
        <span>Needs your attention</span>
      </div>
      <div className="attention-list">
        {needsAttention.map(acc => {
          const nextAction = acc.openThreads[0]?.title || acc.opportunity.recommendedEngagement.nextMove;
          const statusEmoji = acc.statusFlag === 'cold' ? '🔴' : '🟡';
          return (
            <AccountLink key={acc.id} accountSlug={acc.slug}>
              <div className="attention-item">
                <div className="attention-item-left">
                  <span className="attention-status">{statusEmoji}</span>
                  <div className="attention-info">
                    <span className="attention-name">{acc.name}</span>
                    <span className="attention-detail">
                      {acc.daysSilent}d silent · {nextAction}
                    </span>
                  </div>
                </div>
                <ChevronRight size={14} className="attention-chevron" />
              </div>
            </AccountLink>
          );
        })}
      </div>
    </div>
  );
};

// ─── Recent Activity Feed ───
const RecentActivity: React.FC = () => {
  const recentEvents = AUDIT_EVENTS.slice(0, 6);

  const eventIcon = (type: string) => {
    if (type.includes('email')) return <Mail size={12} />;
    if (type.includes('draft')) return <FileText size={12} />;
    if (type.includes('stage') || type.includes('classified')) return <TrendingUp size={12} />;
    return <Zap size={12} />;
  };

  return (
    <div className="dashboard-section">
      <div className="dashboard-section-title">
        <Clock size={14} />
        <span>Recent activity</span>
      </div>
      <div className="activity-feed">
        {recentEvents.map(evt => (
          <div key={evt.id} className="activity-item">
            <div className="activity-icon">{eventIcon(evt.eventType)}</div>
            <div className="activity-content">
              <span className="activity-text">
                {evt.accountName && (
                  <AccountLink accountSlug={ACCOUNTS.find(a => a.name === evt.accountName)?.slug || ''}>
                    <strong>{evt.accountName}</strong>
                  </AccountLink>
                )}
                {evt.accountName ? ' · ' : ''}{evt.detail}
              </span>
            </div>
            <span className="activity-time">{relativeTime(evt.timestamp)}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

// ─── Main Dashboard ───
interface DashboardProps {
  onAskRadar: (text: string) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ onAskRadar }) => {
  const [inputValue, setInputValue] = useState('');
  const { navigateToView } = useNavigation();

  const pendingApprovals = RETURN_REVIEW.suggestions.filter(s => s.lane === 'needs_approval').length;
  const readyDrafts = RETURN_REVIEW.readyToAct.length;
  const coldAccounts = ACCOUNTS.filter(a => a.statusFlag === 'cold' || a.statusFlag === 'stale').length;
  const activeAccounts = ACCOUNTS.filter(a => !['closed_won', 'closed_lost'].includes(a.stage)).length;

  const handleSubmit = () => {
    const text = inputValue.trim();
    if (!text) return;
    onAskRadar(text);
    setInputValue('');
  };

  return (
    <div className="dashboard">
      <div className="dashboard-scroll">
        <div className="dashboard-inner">
          {/* ─── Greeting ─── */}
          <div className="dashboard-greeting">
            <h1 className="dashboard-greeting-text">
              {getGreeting()}.
            </h1>
            <p className="dashboard-greeting-sub">
              Here's where things stand across your {activeAccounts} active accounts.
            </p>
          </div>

          {/* ─── Stat Cards ─── */}
          <div className="dashboard-stats">
            <button
              className="stat-card stat-card-approvals"
              onClick={() => navigateToView('chat')}
            >
              <div className="stat-card-value">{pendingApprovals}</div>
              <div className="stat-card-label">to review</div>
            </button>
            <button
              className="stat-card stat-card-drafts"
              onClick={() => navigateToView('chat')}
            >
              <div className="stat-card-value">{readyDrafts}</div>
              <div className="stat-card-label">drafts ready</div>
            </button>
            <button
              className="stat-card stat-card-cold"
              onClick={() => navigateToView('brain')}
            >
              <div className="stat-card-value">{coldAccounts}</div>
              <div className="stat-card-label">need attention</div>
            </button>
            <div className="stat-card stat-card-pipeline">
              <div className="stat-card-value">{activeAccounts}</div>
              <div className="stat-card-label">active accounts</div>
            </div>
          </div>

          {/* ─── Pipeline ─── */}
          <div className="dashboard-section">
            <div className="dashboard-section-title">
              <Users size={14} />
              <span>Your pipeline</span>
            </div>
            <PipelineFunnel />
          </div>

          {/* ─── Attention ─── */}
          <AttentionList />

          {/* ─── Activity ─── */}
          <RecentActivity />

          {/* ─── Quick Ask ─── */}
          <div className="dashboard-ask">
            <div className="dashboard-ask-inner">
              <div className="chat-input-wrapper">
                <textarea
                  className="chat-input"
                  placeholder="What do you need?"
                  value={inputValue}
                  onChange={e => setInputValue(e.target.value)}
                  onKeyDown={e => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      handleSubmit();
                    }
                  }}
                  rows={1}
                />
                <button
                  className="chat-input-send"
                  onClick={handleSubmit}
                  disabled={!inputValue.trim()}
                >
                  <ArrowUp size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
