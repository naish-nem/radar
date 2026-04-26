import React, { useState } from 'react';
import type { Account, Stage } from '../data/mockData';
import { STAGE_CONFIG } from '../data/mockData';
import {
  ArrowLeft,
  Mail,
  Phone,
  FileText,
  StickyNote,
  AlertCircle,
  ChevronDown,
  ChevronRight,
  Clock,
  User,
  DollarSign,
  Target,
  Shield,
  Sparkles,
  MessageSquare,
  GitBranch,
  ExternalLink,
  CheckCircle2,
  Circle,
  Zap,
  Brain,
  Search,
  TrendingUp,
  ClipboardList,
  Flag,
  Send,
  PenLine,
  PhoneCall,
} from 'lucide-react';

interface HumanNote {
  id: string;
  content: string;
  timestamp: string;
  author: string;
}

interface Props {
  account: Account;
  onBack: () => void;
}

// ─── Source type definitions ───
type SourceType = 'email' | 'call' | 'notion' | 'note' | 'system';

interface SourceEvent {
  id: string;
  date: string;
  type: SourceType;
  title: string;
  summary: string;
  from?: string;
  to?: string;
  sentiment?: 'positive' | 'neutral' | 'negative' | 'urgent';
  commitments?: string[];
  flags?: string[];
  confidence?: number;
  reasoning?: string;
  raw?: string;
  isOpen?: boolean;
}

// ─── Generate rich source events from account timeline ───
function generateSourceEvents(account: Account): SourceEvent[] {
  return account.timeline.map((entry) => {
    const isEmail = entry.eventId.startsWith('email_') || entry.eventId.startsWith('msg_');
    const isCall = entry.eventId.startsWith('call_');
    const isCorrection = entry.eventId.startsWith('correction_');
    const isClassifier = entry.eventId.startsWith('classifier_');
    const isWon = entry.eventId.startsWith('evt_won');

    let type: SourceType = 'note';
    if (isEmail) type = 'email';
    else if (isCall) type = 'call';
    else if (isCorrection || isClassifier || isWon) type = 'system';

    const isOpen = entry.content.includes('OPEN');

    // Enrich with simulated data
    const sentimentMap: Record<string, 'positive' | 'neutral' | 'negative' | 'urgent'> = {
      'Budget confirmed': 'positive',
      'pricing question': 'urgent',
      'interested': 'positive',
      'wants to start': 'positive',
      'wants to talk': 'positive',
      'wants to discuss': 'positive',
      'budget approved': 'positive',
      'signed': 'positive',
      'Cold outreach': 'neutral',
      'corrected': 'neutral',
    };

    let sentiment: 'positive' | 'neutral' | 'negative' | 'urgent' = 'neutral';
    for (const [key, val] of Object.entries(sentimentMap)) {
      if (entry.content.toLowerCase().includes(key.toLowerCase())) {
        sentiment = val;
        break;
      }
    }

    const commitments: string[] = [];
    if (entry.content.includes('SOW')) commitments.push('SOW delivery promised');
    if (entry.content.includes('Budget confirmed')) commitments.push('Budget confirmed at stated amount');
    if (entry.content.includes('start in May')) commitments.push('Target start date: May');
    if (entry.content.includes('MSA')) commitments.push('MSA terms under review');

    const flags: string[] = [];
    if (isOpen) flags.push('open_thread');
    if (entry.content.includes('budget') || entry.content.includes('Budget')) flags.push('budget_mentioned');
    if (entry.content.includes('pricing')) flags.push('pricing_discussed');

    return {
      id: entry.eventId,
      date: entry.date,
      type,
      title: entry.content.replace(' — OPEN', ''),
      summary: entry.content,
      from: isEmail ? (entry.content.includes('Sent') ? 'You' : account.champion) : undefined,
      to: isEmail ? (entry.content.includes('Sent') ? account.champion : 'You') : undefined,
      sentiment,
      commitments: commitments.length > 0 ? commitments : undefined,
      flags: flags.length > 0 ? flags : undefined,
      confidence: isClassifier ? account.stageConfidence : undefined,
      reasoning: isClassifier ? `Classified based on language patterns in recent thread. ${account.stageSource}` : isCorrection ? 'Human correction overrides classifier output. Pattern logged for Dream cycle review.' : undefined,
      isOpen,
    };
  });
}

// ─── Collapsible Section ───
const Section: React.FC<{
  title: string;
  icon: React.ReactNode;
  defaultOpen?: boolean;
  badge?: string;
  children: React.ReactNode;
}> = ({ title, icon, defaultOpen = true, badge, children }) => {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="detail-section">
      <button className="detail-section-header" onClick={() => setOpen(!open)}>
        <div className="detail-section-header-left">
          {icon}
          <span className="detail-section-title">{title}</span>
          {badge && <span className="detail-section-badge">{badge}</span>}
        </div>
        {open ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
      </button>
      {open && <div className="detail-section-content">{children}</div>}
    </div>
  );
};

// ─── Source Icon ───
const SourceIcon: React.FC<{ type: SourceType; size?: number }> = ({ type, size = 14 }) => {
  const iconMap = {
    email: <Mail size={size} />,
    call: <Phone size={size} />,
    notion: <FileText size={size} />,
    note: <StickyNote size={size} />,
    system: <Zap size={size} />,
  };
  const colorMap = {
    email: '#3b82f6',
    call: '#22c55e',
    notion: '#a78bfa',
    note: '#f59e0b',
    system: '#6b7280',
  };
  return (
    <div style={{
      width: size + 10,
      height: size + 10,
      borderRadius: 6,
      background: `${colorMap[type]}15`,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: colorMap[type],
      flexShrink: 0,
    }}>
      {iconMap[type]}
    </div>
  );
};

// ─── Sentiment Dot ───
const SentimentDot: React.FC<{ sentiment: string }> = ({ sentiment }) => {
  const colors = {
    positive: '#22c55e',
    neutral: '#6b7280',
    negative: '#ef4444',
    urgent: '#f59e0b',
  };
  return (
    <div style={{
      width: 6,
      height: 6,
      borderRadius: '50%',
      background: colors[sentiment as keyof typeof colors] || '#6b7280',
      flexShrink: 0,
    }} />
  );
};

// ─── Agent Thinking Block ───
const ThinkingBlock: React.FC<{ reasoning: string; confidence?: number; actor: string }> = ({ reasoning, confidence, actor }) => {
  const [expanded, setExpanded] = useState(false);
  return (
    <div className="thinking-block">
      <button className="thinking-block-toggle" onClick={() => setExpanded(!expanded)}>
        <div className="thinking-block-left">
          <Sparkles size={11} className="thinking-icon" />
          <span>{actor}</span>
          {confidence !== undefined && (
            <span className="thinking-conf">conf {confidence.toFixed(2)}</span>
          )}
        </div>
        {expanded ? <ChevronDown size={12} /> : <ChevronRight size={12} />}
      </button>
      {expanded && (
        <div className="thinking-block-content">
          {reasoning}
        </div>
      )}
    </div>
  );
};

const CitationRow: React.FC<{ citations: Account['opportunity']['businessProblem']['citations'] }> = ({ citations }) => (
  <div className="citation-row">
    Evidence
    {citations.map((citation, index) => (
      <span key={`${citation.id}-${index}`} className="citation" style={{ marginLeft: 6 }}>
        [{citation.id}]
        <span className="citation-tooltip">{citation.quote}</span>
      </span>
    ))}
  </div>
);

export const AccountDetailView: React.FC<Props> = ({ account, onBack }) => {
  const stageConfig = STAGE_CONFIG[account.stage];
  const opportunity = account.opportunity;
  const sourceEvents = generateSourceEvents(account);
  const reversedEvents = [...sourceEvents].reverse();
  const [sourceFilter, setSourceFilter] = useState<SourceType | 'all'>('all');

  // ─── Human notes state ───
  const [humanNotes, setHumanNotes] = useState<HumanNote[]>([]);
  const [noteText, setNoteText] = useState('');
  const [showNoteComposer, setShowNoteComposer] = useState(false);
  const [showStageEditor, setShowStageEditor] = useState(false);

  const addNote = () => {
    if (!noteText.trim()) return;
    const note: HumanNote = {
      id: `note_${Date.now()}`,
      content: noteText.trim(),
      timestamp: new Date().toISOString().split('T')[0],
      author: 'You',
    };
    setHumanNotes(prev => [note, ...prev]);
    setNoteText('');
    setShowNoteComposer(false);
  };

  const logCall = () => {
    const note: HumanNote = {
      id: `call_${Date.now()}`,
      content: `Call logged with ${account.champion} (${account.championRole})`,
      timestamp: new Date().toISOString().split('T')[0],
      author: 'You',
    };
    setHumanNotes(prev => [note, ...prev]);
  };

  const filteredEvents = sourceFilter === 'all'
    ? reversedEvents
    : reversedEvents.filter(e => e.type === sourceFilter);

  const statusEmoji = account.statusFlag === 'cold' ? '🔴' : account.statusFlag === 'stale' ? '🟡' : account.statusFlag === 'warm' ? '🟡' : '🟢';

  // Count source types
  const sourceCounts = sourceEvents.reduce<Record<string, number>>((acc, e) => {
    acc[e.type] = (acc[e.type] || 0) + 1;
    return acc;
  }, {});

  return (
    <div className="account-detail">
      {/* ─── Top Bar ─── */}
      <div className="account-detail-topbar">
        <button className="btn btn-ghost" onClick={onBack} style={{ gap: 6 }}>
          <ArrowLeft size={14} /> All accounts
        </button>
        <div style={{ display: 'flex', gap: 'var(--space-sm)', alignItems: 'center' }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--font-size-xs)', color: 'var(--text-muted)' }}>
            brain/accounts/{account.slug}.md
          </span>
          <button className="btn btn-ghost" style={{ padding: 4 }}><ExternalLink size={12} /></button>
        </div>
      </div>

      <div className="account-detail-scroll">
        <div className="account-detail-inner">
          {/* ─── Hero ─── */}
          <div className="account-detail-hero">
            <div className="account-detail-hero-top">
              <div>
                <h1 className="account-detail-name">{account.name}</h1>
                <div className="account-detail-tags">
                  <span className={`tag tag-stage ${account.stage}`}>{stageConfig.label}</span>
                  <span className={`tag tag-status ${account.statusFlag}`}>
                    {statusEmoji} {account.daysSilent}d silent
                  </span>
                  {account.stageConfidence < 1 && (
                    <span className="tag" style={{ background: 'var(--bg-hover)', color: 'var(--text-tertiary)', fontFamily: 'var(--font-mono)' }}>
                      <Shield size={9} style={{ marginRight: 3 }} /> conf {account.stageConfidence.toFixed(2)}
                    </span>
                  )}
                  {account.tags.map(t => (
                    <span key={t} className="tag" style={{ background: 'var(--bg-hover)', color: 'var(--text-muted)' }}>{t}</span>
                  ))}
                </div>
              </div>
            </div>

            {/* ─── Quick Action Bar ─── */}
            <div className="account-quick-actions">
              <button
                className="btn btn-primary btn-sm"
                onClick={() => setShowNoteComposer(!showNoteComposer)}
              >
                <PenLine size={13} /> Add note
              </button>
              <button className="btn btn-secondary btn-sm" onClick={logCall}>
                <PhoneCall size={13} /> Log call
              </button>
              <button
                className="btn btn-secondary btn-sm"
                onClick={() => setShowStageEditor(!showStageEditor)}
              >
                <TrendingUp size={13} /> Edit stage
              </button>
            </div>

            {/* ─── Stage Editor ─── */}
            {showStageEditor && (
              <div className="note-composer">
                <div className="note-composer-label">Override stage</div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-xs)' }}>
                  {(['lead', 'qualified', 'discovery', 'proposal', 'negotiation', 'closed_won'] as Stage[]).map(s => (
                    <button
                      key={s}
                      className={`tag tag-stage ${s} ${account.stage === s ? 'stage-active' : ''}`}
                      style={{
                        cursor: 'pointer',
                        opacity: account.stage === s ? 1 : 0.6,
                        border: account.stage === s ? '2px solid var(--accent)' : '1px solid transparent',
                      }}
                      onClick={() => setShowStageEditor(false)}
                    >
                      {STAGE_CONFIG[s].label}
                    </button>
                  ))}
                </div>
                <div className="note-composer-hint">Stage changes create a correction event visible in the timeline.</div>
              </div>
            )}

            {/* ─── Note Composer ─── */}
            {showNoteComposer && (
              <div className="note-composer">
                <div className="note-composer-label">Add a note</div>
                <textarea
                  className="note-textarea"
                  placeholder="What did you learn? What should you remember?"
                  value={noteText}
                  onChange={e => setNoteText(e.target.value)}
                  rows={3}
                  autoFocus
                />
                <div className="note-composer-actions">
                  <button
                    className="btn btn-primary btn-sm"
                    onClick={addNote}
                    disabled={!noteText.trim()}
                  >
                    <Send size={12} /> Save note
                  </button>
                  <button
                    className="btn btn-ghost btn-sm"
                    onClick={() => { setShowNoteComposer(false); setNoteText(''); }}
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* ─── Two Column Layout ─── */}
          <div className="account-detail-grid">
            {/* LEFT COLUMN — Compiled Truth + Key Facts */}
            <div className="account-detail-left">
              {/* Compiled Truth */}
              <Section title="Compiled Truth" icon={<Brain size={14} />}>
                <p className="compiled-truth-text">{account.compiledTruth}</p>
                <div className="compiled-truth-meta">
                  <Sparkles size={10} />
                  Last rewritten by Dream cycle · {account.timeline[account.timeline.length - 1]?.date}
                </div>
              </Section>

              <Section title="Opportunity Shape" icon={<Target size={14} />}>
                <div className="opportunity-detail-grid">
                  <div className="opportunity-detail-card">
                    <div className="opportunity-detail-label">Business problem</div>
                    <div className="opportunity-detail-value">{opportunity.businessProblem.summary}</div>
                    <div className="opportunity-detail-subvalue">{opportunity.businessProblem.whyNow}</div>
                  </div>
                  <div className="opportunity-detail-card">
                    <div className="opportunity-detail-label">Qualification</div>
                    <div className="opportunity-detail-value">{opportunity.qualification.label}</div>
                    <div className="opportunity-detail-subvalue">{opportunity.qualification.verdict}</div>
                  </div>
                  <div className="opportunity-detail-card">
                    <div className="opportunity-detail-label">Readiness</div>
                    <div className="opportunity-detail-value">{opportunity.readiness.label}</div>
                    <div className="opportunity-detail-subvalue">{opportunity.readiness.summary}</div>
                  </div>
                  <div className="opportunity-detail-card">
                    <div className="opportunity-detail-label">Sell first</div>
                    <div className="opportunity-detail-value">{opportunity.recommendedEngagement.firstSell}</div>
                    <div className="opportunity-detail-subvalue">{opportunity.recommendedEngagement.why}</div>
                  </div>
                </div>

                <div className="opportunity-detail-columns">
                  <div className="opportunity-detail-list-card">
                    <div className="opportunity-detail-list-title">
                      <CheckCircle2 size={12} /> What makes this real
                    </div>
                    {opportunity.qualification.indicators.map((item) => (
                      <div key={item} className="opportunity-detail-list-item">{item}</div>
                    ))}
                  </div>
                  <div className="opportunity-detail-list-card">
                    <div className="opportunity-detail-list-title">
                      <AlertCircle size={12} /> Gaps before handoff
                    </div>
                    {opportunity.readiness.gaps.map((item) => (
                      <div key={item} className="opportunity-detail-list-item">{item}</div>
                    ))}
                  </div>
                </div>

                <div className="opportunity-next-move">
                  <div className="opportunity-detail-list-title">
                    <GitBranch size={12} /> Next move
                  </div>
                  <div>{opportunity.recommendedEngagement.nextMove}</div>
                </div>

                <CitationRow citations={opportunity.businessProblem.citations} />
              </Section>

              {/* Key Facts Grid */}
              <Section title="Key Facts" icon={<Target size={14} />}>
                <div className="facts-grid">
                  <div className="fact-card">
                    <div className="fact-card-icon"><User size={13} /></div>
                    <div>
                      <div className="fact-card-label">Champion</div>
                      <div className="fact-card-value">{account.champion}</div>
                      <div className="fact-card-sub">{account.championRole}</div>
                    </div>
                  </div>
                  <div className="fact-card">
                    <div className="fact-card-icon"><DollarSign size={13} /></div>
                    <div>
                      <div className="fact-card-label">Budget</div>
                      <div className="fact-card-value">{account.budget || 'Not discussed'}</div>
                      {account.budget && <div className="fact-card-sub">Confirmed</div>}
                    </div>
                  </div>
                  <div className="fact-card">
                    <div className="fact-card-icon"><Clock size={13} /></div>
                    <div>
                      <div className="fact-card-label">Last Contact</div>
                      <div className="fact-card-value">{account.lastContact}</div>
                      <div className="fact-card-sub">{account.daysSilent}d ago</div>
                    </div>
                  </div>
                  <div className="fact-card">
                    <div className="fact-card-icon"><TrendingUp size={13} /></div>
                    <div>
                      <div className="fact-card-label">Stage</div>
                      <div className="fact-card-value">{stageConfig.label}</div>
                      <div className="fact-card-sub">SLA: {stageConfig.sla ?? '—'}d</div>
                    </div>
                  </div>
                </div>

                {/* Decision Makers */}
                <div style={{ marginTop: 'var(--space-lg)' }}>
                  <div className="fact-card-label" style={{ marginBottom: 'var(--space-sm)' }}>
                    <Target size={10} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 4 }} />
                    Decision Makers
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-sm)' }}>
                    {account.decisionMakers.map((dm, i) => (
                      <div key={i} className="person-chip">
                        <div className="person-chip-avatar">{dm.charAt(0)}</div>
                        <span>{dm}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </Section>

              <Section
                title="Constraint Tracker"
                icon={<AlertCircle size={14} />}
                badge={String(opportunity.constraints.length)}
              >
                <div className="constraint-list">
                  {opportunity.constraints.map((item) => (
                    <div key={`${item.category}-${item.label}`} className="constraint-item">
                      <div className="constraint-item-top">
                        <span className={`constraint-pill ${item.severity}`}>{item.severity}</span>
                        <span className="constraint-item-title">{item.label}</span>
                        <span className="constraint-item-category">{item.category}</span>
                      </div>
                      <div className="constraint-item-detail">{item.detail}</div>
                      <CitationRow citations={item.citations} />
                    </div>
                  ))}
                </div>
              </Section>

              {/* Open Threads */}
              {account.openThreads.length > 0 && (
                <Section
                  title="Open Threads"
                  icon={<AlertCircle size={14} />}
                  badge={String(account.openThreads.length)}
                >
                  <div className="open-threads-list">
                    {account.openThreads.map((thread, i) => (
                      <div key={i} className="open-thread-item">
                        <div className="open-thread-dot" />
                        <div>
                          <div className="open-thread-title">{thread.title}</div>
                          <div className="open-thread-detail">{thread.detail}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </Section>
              )}

              <Section title="Consultant Handoff" icon={<Flag size={14} />}>
                <div className="handoff-detail-summary">{opportunity.handoffBrief.summary}</div>
                <div className="opportunity-detail-columns">
                  <div className="opportunity-detail-list-card">
                    <div className="opportunity-detail-list-title">
                      <ClipboardList size={12} /> Needs to know
                    </div>
                    {opportunity.handoffBrief.consultantNeedsToKnow.map((item) => (
                      <div key={item} className="opportunity-detail-list-item">{item}</div>
                    ))}
                  </div>
                  <div className="opportunity-detail-list-card">
                    <div className="opportunity-detail-list-title">
                      <Circle size={10} /> Resolve next
                    </div>
                    {opportunity.handoffBrief.questionsToResolve.map((item) => (
                      <div key={item} className="opportunity-detail-list-item">{item}</div>
                    ))}
                  </div>
                </div>
                <div className="opportunity-success-state">
                  <div className="opportunity-detail-list-title">
                    <Flag size={12} /> Success looks like
                  </div>
                  <div>{opportunity.handoffBrief.successLooksLike}</div>
                </div>
                <CitationRow citations={opportunity.handoffBrief.citations} />
              </Section>

              {/* Stage History — shows classifier reasoning */}
              <Section title="Agent Reasoning" icon={<Sparkles size={14} />} defaultOpen={false}>
                <div className="reasoning-list">
                  <ThinkingBlock
                    reasoning={`Stage classified as ${stageConfig.label} based on analysis of recent thread activity. ${account.stageSource}. Matched pattern: stage-indicating language combined with active engagement signals.`}
                    confidence={account.stageConfidence}
                    actor="Classifier"
                  />
                  <ThinkingBlock
                    reasoning={`Enrichment pass extracted ${account.openThreads.length} open thread(s) and identified ${account.decisionMakers.length} decision maker(s). Sentiment analysis: recent communications show ${account.statusFlag === 'active' ? 'positive' : 'cooling'} engagement.`}
                    actor="Enricher"
                  />
                  {account.budget && (
                    <ThinkingBlock
                      reasoning={`Budget signal detected and confirmed. Value: ${account.budget}. Source: direct confirmation during call. High confidence — explicitly stated by decision maker.`}
                      confidence={0.95}
                      actor="Enricher"
                    />
                  )}
                  <ThinkingBlock
                    reasoning={`Opportunity shaper verdict: ${opportunity.qualification.verdict} Recommended first sale: ${opportunity.recommendedEngagement.firstSell}. Next move: ${opportunity.recommendedEngagement.nextMove}`}
                    confidence={0.86}
                    actor="Opportunity Shaper"
                  />
                  <ThinkingBlock
                    reasoning={`Delivery handoff summary: ${opportunity.handoffBrief.summary} Success condition: ${opportunity.handoffBrief.successLooksLike}`}
                    confidence={0.82}
                    actor="Handoff Writer"
                  />
                </div>
              </Section>
            </div>

            {/* RIGHT COLUMN — Unified Source Timeline */}
            <div className="account-detail-right">
              <Section title="Sources" icon={<Search size={14} />} badge={`${sourceEvents.length} events`}>
                {/* Source Filters */}
                <div className="source-filters">
                  <button
                    className={`source-filter ${sourceFilter === 'all' ? 'active' : ''}`}
                    onClick={() => setSourceFilter('all')}
                  >
                    All ({sourceEvents.length})
                  </button>
                  {Object.entries(sourceCounts).map(([type, count]) => (
                    <button
                      key={type}
                      className={`source-filter ${sourceFilter === type ? 'active' : ''}`}
                      onClick={() => setSourceFilter(sourceFilter === type ? 'all' : type as SourceType)}
                    >
                      <SourceIcon type={type as SourceType} size={10} />
                      {type} ({count})
                    </button>
                  ))}
                </div>

                {/* Human Notes */}
                {humanNotes.length > 0 && (
                  <div className="human-notes-section">
                    {humanNotes.map(note => (
                      <div key={note.id} className="human-note-card">
                        <div className="human-note-header">
                          <div className="human-note-avatar">
                            <User size={11} />
                          </div>
                          <span className="human-note-author">{note.author}</span>
                          <span className="human-note-time">{note.timestamp}</span>
                        </div>
                        <div className="human-note-content">{note.content}</div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Source Events */}
                <div className="source-timeline">
                  {filteredEvents.map((event, i) => (
                    <SourceEventCard key={`${event.id}-${i}`} event={event} />
                  ))}
                </div>
              </Section>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// ─── Individual Source Event Card ───
const SourceEventCard: React.FC<{ event: SourceEvent }> = ({ event }) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className={`source-event ${event.isOpen ? 'source-event-open' : ''}`}>
      <div className="source-event-header" onClick={() => setExpanded(!expanded)}>
        <div className="source-event-left">
          <SourceIcon type={event.type} size={13} />
          <div className="source-event-meta">
            <div className="source-event-title-row">
              <span className="source-event-title">{event.title}</span>
              {event.isOpen && (
                <span className="source-event-open-badge">OPEN</span>
              )}
            </div>
            <div className="source-event-date">
              <span className="source-event-date-text">{event.date}</span>
              <span className="source-event-id">{event.id}</span>
              {event.from && (
                <span className="source-event-from">
                  {event.from} → {event.to}
                </span>
              )}
              {event.sentiment && <SentimentDot sentiment={event.sentiment} />}
            </div>
          </div>
        </div>
        <ChevronRight size={12} className={`source-event-chevron ${expanded ? 'rotated' : ''}`} />
      </div>

      {expanded && (
        <div className="source-event-detail">
          {event.commitments && event.commitments.length > 0 && (
            <div className="source-event-section">
              <div className="source-event-section-label">
                <CheckCircle2 size={10} /> Commitments extracted
              </div>
              {event.commitments.map((c, i) => (
                <div key={i} className="source-event-commitment">{c}</div>
              ))}
            </div>
          )}

          {event.flags && event.flags.length > 0 && (
            <div className="source-event-section">
              <div className="source-event-section-label">
                <AlertCircle size={10} /> Flags
              </div>
              <div style={{ display: 'flex', gap: 'var(--space-xs)', flexWrap: 'wrap' }}>
                {event.flags.map((f, i) => (
                  <span key={i} className="source-event-flag">{f.replace(/_/g, ' ')}</span>
                ))}
              </div>
            </div>
          )}

          {event.reasoning && (
            <ThinkingBlock
              reasoning={event.reasoning}
              confidence={event.confidence}
              actor={event.type === 'system' ? 'Classifier' : 'Enricher'}
            />
          )}

          <div className="source-event-raw-link">
            <MessageSquare size={10} />
            View raw event · {event.id}
          </div>
        </div>
      )}
    </div>
  );
};
