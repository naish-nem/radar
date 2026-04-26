import React, { useState, useCallback, useRef } from 'react';
import {
  Radar,
  MessageSquare,
  Users,
  Activity,
  Settings,
  Sun,
  ChevronRight,
  ArrowUp,
  Zap,
  Home,
} from 'lucide-react';
import {
  SCENARIOS,
  ACCOUNTS,
  RETURN_REVIEW,
} from './data/mockData';
import type {
  Message,
  ConversationScenario,
} from './data/mockData';
import { ChatStream } from './components/ChatStream';
import { AuditLog } from './components/AuditLog';
import { BrainBrowser } from './components/BrainBrowser';
import { Dashboard } from './components/Dashboard';
import { NavigationProvider } from './components/NavigationContext';
import './index.css';

type View = 'home' | 'chat' | 'audit' | 'brain';

// ─── Greeting helper ───
function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
}

// ─── Scenario labels with user-intent copy ───
const SCENARIO_LABELS: Record<string, { label: string; description: string }> = {
  return_review: { label: 'Catch me up', description: 'What changed and what needs your call' },
  morning_brief: { label: 'What should I do first?', description: 'Priority accounts with ready-to-send drafts' },
  who_gone_dark: { label: 'Anyone I\'m losing?', description: 'Accounts going cold, ranked by urgency' },
  opportunity_shape: { label: 'How should I sell this?', description: 'Problem → readiness → first move' },
  ad_hoc_query: { label: 'Who mentioned budget?', description: 'Search across all accounts' },
  call_log: { label: 'Log a conversation', description: '"I just talked to…"' },
  correction: { label: 'Fix something', description: '"That stage is wrong…"' },
  deep_dive: { label: 'Deep-dive an account', description: '"Tell me about…"' },
};

// ─── Simulated response map for interactive demo ───
const INTERACTIVE_RESPONSES: Record<string, { content?: string; scenario?: string }> = {
  'who\'s gone dark': { scenario: 'who_gone_dark' },
  'who\'s gone dark?': { scenario: 'who_gone_dark' },
  'whos gone dark': { scenario: 'who_gone_dark' },
  'what changed since last session': { scenario: 'return_review' },
  'what changed since last session?': { scenario: 'return_review' },
  'what needs approval': { scenario: 'return_review' },
  'what needs approval?': { scenario: 'return_review' },
  'show my approval queue': { scenario: 'return_review' },
  'show my approval queue?': { scenario: 'return_review' },
  'review queue': { scenario: 'return_review' },
  'catch me up': { scenario: 'return_review' },
  'what should i do first': { scenario: 'morning_brief' },
  'what should i do first?': { scenario: 'morning_brief' },
  'anyone i\'m losing': { scenario: 'who_gone_dark' },
  'anyone i\'m losing?': { scenario: 'who_gone_dark' },
  'which accounts mentioned budget this quarter': { scenario: 'ad_hoc_query' },
  'budget': { scenario: 'ad_hoc_query' },
  'tell me about acme': { scenario: 'deep_dive' },
  'acme': { scenario: 'deep_dive' },
  'what should we sell acme first': { scenario: 'opportunity_shape' },
  'what should we sell acme first?': { scenario: 'opportunity_shape' },
  'shape the acme opportunity': { scenario: 'opportunity_shape' },
  'how ready is acme to execute': { scenario: 'opportunity_shape' },
  'how should i sell this': { scenario: 'opportunity_shape' },
  'how should i sell this?': { scenario: 'opportunity_shape' },
  'just got off call with sarah at harper, she wants to start in may': { scenario: 'call_log' },
  'acme isn\'t in proposal, we never sent one': { scenario: 'correction' },
};

function matchInput(input: string): { content?: string; scenario?: string } | null {
  const lower = input.toLowerCase().trim();

  // Exact match
  if (INTERACTIVE_RESPONSES[lower]) return INTERACTIVE_RESPONSES[lower];

  // Fuzzy match
  for (const [key, val] of Object.entries(INTERACTIVE_RESPONSES)) {
    if (lower.includes(key) || key.includes(lower)) return val;
  }

  // Keyword matching
  if (lower.includes('dark') || lower.includes('stale') || lower.includes('silent') || lower.includes('losing')) {
    return { scenario: 'who_gone_dark' };
  }
  if (
    lower.includes('what changed')
    || lower.includes('approval queue')
    || lower.includes('needs approval')
    || (lower.includes('review') && lower.includes('queue'))
    || lower.includes('catch me up')
  ) {
    return { scenario: 'return_review' };
  }
  if (lower.includes('budget') || lower.includes('money') || lower.includes('cost')) {
    return { scenario: 'ad_hoc_query' };
  }
  if (lower.includes('acme') && (lower.includes('about') || lower.includes('tell'))) {
    return { scenario: 'deep_dive' };
  }
  if (lower.includes('acme') && (lower.includes('sell first') || lower.includes('ready') || lower.includes('shape') || lower.includes('sell'))) {
    return { scenario: 'opportunity_shape' };
  }
  if (lower.includes('call') && lower.includes('harper')) {
    return { scenario: 'call_log' };
  }
  if (lower.includes('correction') || (lower.includes('proposal') && lower.includes('isn\'t'))) {
    return { scenario: 'correction' };
  }

  return null;
}

function App() {
  const [view, setView] = useState<View>('home');
  const [messages, setMessages] = useState<Message[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [hasStarted, setHasStarted] = useState(false);
  // For BrainBrowser deep-link: when an account is navigated to from outside
  const [targetAccountSlug, setTargetAccountSlug] = useState<string | null>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const messageCounter = useRef(0);

  const addMessages = useCallback((msgs: Message[], delay = 0) => {
    if (delay === 0) {
      setMessages(prev => [...prev, ...msgs]);
      return;
    }

    setIsTyping(true);
    let current = 0;

    const addNext = () => {
      if (current >= msgs.length) {
        setIsTyping(false);
        return;
      }
      const ms = msgs[current];
      // Variable delay based on content length
      const baseDelay = current === 0 ? delay : 400;
      const contentDelay = Math.min((ms.content?.length || 0) * 3, 800);
      const totalDelay = baseDelay + contentDelay;

      setTimeout(() => {
        setMessages(prev => [...prev, ms]);
        current++;
        addNext();
      }, totalDelay);
    };

    addNext();
  }, []);

  const loadScenario = useCallback((scenario: ConversationScenario) => {
    setHasStarted(true);
    setMessages([]);
    setTimeout(() => {
      addMessages(scenario.messages, 600);
    }, 100);
  }, [addMessages]);

  const handleSend = useCallback((textOverride?: string) => {
    const text = (textOverride || inputValue).trim();
    if (!text) return;

    // Switch to chat view if not already there
    if (view !== 'chat') {
      setView('chat');
    }

    setHasStarted(true);
    const userMsg: Message = {
      id: `user_${++messageCounter.current}`,
      type: 'user',
      content: text,
      timestamp: new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true }),
    };

    setMessages(prev => [...prev, userMsg]);
    setInputValue('');

    const match = matchInput(text);

    if (match?.scenario) {
      const scenario = SCENARIOS.find(s => s.id === match.scenario);
      if (scenario) {
        // Skip the user message from the scenario (first message is usually user)
        const radarMsgs = scenario.messages.filter(m => m.type === 'radar');
        addMessages(radarMsgs, 800);
        return;
      }
    }

    // Default fallback response
    setIsTyping(true);
    setTimeout(() => {
      const fallbackMsg: Message = {
        id: `radar_${++messageCounter.current}`,
        type: 'radar',
        content: `I don't have specific data matching "${text}" right now. Try:\n— "catch me up" — what changed since you were last here\n— "what should I do first?" — priority accounts with drafts\n— "anyone I'm losing?" — accounts going cold\n— "tell me about acme" — deep-dive an account\n— "how should I sell this?" — opportunity shaping\n— "just got off call with sarah at harper" — log a conversation`,
        timestamp: new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true }),
      };
      setMessages(prev => [...prev, fallbackMsg]);
      setIsTyping(false);
    }, 1200);
  }, [inputValue, addMessages, view]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  // ─── Navigation context ───
  const navigateToAccount = useCallback((slug: string) => {
    setTargetAccountSlug(slug);
    setView('brain');
  }, []);

  const navigateToView = useCallback((v: View) => {
    setView(v);
    if (v !== 'brain') {
      setTargetAccountSlug(null);
    }
  }, []);

  const pendingApprovals = RETURN_REVIEW.suggestions.filter(item => item.lane === 'needs_approval').length;
  const activeAccountCount = ACCOUNTS.filter(a => !['closed_won', 'closed_lost'].includes(a.stage)).length;

  return (
    <NavigationProvider value={{ navigateToAccount, navigateToView }}>
      <div className="app-layout">
        {/* ─── Sidebar ─── */}
        <aside className="sidebar">
          <div className="sidebar-header">
            <div className="sidebar-logo">
              <Radar size={18} />
            </div>
            <div>
              <div className="sidebar-title">Radar</div>
              <div className="sidebar-subtitle">AI Relationship OS</div>
            </div>
          </div>

          <nav className="sidebar-nav">
            <div className="nav-section">
              <div className="nav-section-label">Workspace</div>
              <div
                className={`nav-item ${view === 'home' ? 'active' : ''}`}
                onClick={() => { setView('home'); setTargetAccountSlug(null); }}
              >
                <Home size={16} />
                <span>Home</span>
                {pendingApprovals > 0 && <span className="nav-item-badge">{pendingApprovals}</span>}
              </div>
              <div
                className={`nav-item ${view === 'chat' ? 'active' : ''}`}
                onClick={() => { setView('chat'); setTargetAccountSlug(null); }}
              >
                <MessageSquare size={16} />
                <span>Chat</span>
              </div>
              <div
                className={`nav-item ${view === 'brain' ? 'active' : ''}`}
                onClick={() => { setView('brain'); setTargetAccountSlug(null); }}
              >
                <Users size={16} />
                <span>Accounts</span>
              </div>
              <div
                className={`nav-item ${view === 'audit' ? 'active' : ''}`}
                onClick={() => { setView('audit'); setTargetAccountSlug(null); }}
              >
                <Activity size={16} />
                <span>Activity</span>
              </div>
            </div>

            <div className="nav-section">
              <div className="nav-section-label">Try asking</div>
              {SCENARIOS.map((scenario) => {
                const labelOverride = SCENARIO_LABELS[scenario.id];
                return (
                  <div
                    key={scenario.id}
                    className="nav-item"
                    onClick={() => {
                      setView('chat');
                      setTargetAccountSlug(null);
                      loadScenario(scenario);
                    }}
                  >
                    <ChevronRight size={14} />
                    <div>
                      <div style={{ fontSize: 'var(--font-size-sm)' }}>
                        {labelOverride?.label || scenario.label}
                      </div>
                      <div style={{
                        fontSize: 'var(--font-size-xs)',
                        color: 'var(--text-muted)',
                        marginTop: 1,
                      }}>
                        {labelOverride?.description || scenario.description}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="nav-section">
              <div className="nav-section-label">Accounts</div>
              <div style={{
                padding: '0 var(--space-md)',
                fontSize: 'var(--font-size-xs)',
                color: 'var(--text-muted)',
              }}>
                {activeAccountCount} active · {ACCOUNTS.filter(a => a.statusFlag === 'cold' || a.statusFlag === 'stale').length} need attention
              </div>
            </div>
          </nav>

          <div className="sidebar-footer">
            <div className="status-badge">
              <div className="status-dot" />
              <span>{activeAccountCount} accounts · {pendingApprovals} to review</span>
            </div>
          </div>
        </aside>

        {/* ─── Main Content ─── */}
        <main className="main-content">
          {view === 'home' && (
            <Dashboard
              onAskRadar={(text) => handleSend(text)}
            />
          )}

          {view === 'chat' && (
            <div className="chat-container">
              <div className="chat-header">
                <div className="chat-header-left">
                  <Radar size={18} style={{ color: 'var(--accent)' }} />
                  <span className="chat-header-title">Radar</span>
                </div>
                <div style={{ display: 'flex', gap: 'var(--space-sm)' }}>
                  <button className="btn btn-ghost" style={{ padding: 6 }}>
                    <Sun size={15} />
                  </button>
                  <button className="btn btn-ghost" style={{ padding: 6 }}>
                    <Settings size={15} />
                  </button>
                </div>
              </div>

              {!hasStarted ? (
                /* ─── Empty State ─── */
                <div style={{
                  flex: 1,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: 'var(--space-3xl)',
                  gap: 'var(--space-xl)',
                }}>
                  <div style={{
                    width: 72,
                    height: 72,
                    borderRadius: 'var(--radius-xl)',
                    background: 'linear-gradient(135deg, var(--accent), var(--accent-dim))',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 0 40px rgba(245, 158, 11, 0.15)',
                  }}>
                    <Radar size={32} style={{ color: 'var(--bg-primary)' }} />
                  </div>
                  <div style={{ textAlign: 'center', maxWidth: 460 }}>
                    <h2 style={{
                      fontSize: 'var(--font-size-xl)',
                      fontWeight: 600,
                      marginBottom: 'var(--space-sm)',
                      letterSpacing: '-0.01em',
                    }}>
                      {getGreeting()}.
                    </h2>
                    <p style={{
                      color: 'var(--text-tertiary)',
                      fontSize: 'var(--font-size-md)',
                      lineHeight: 1.7,
                      marginBottom: 'var(--space-2xl)',
                    }}>
                      You have {pendingApprovals} updates to review across {RETURN_REVIEW.changedAccounts.length} accounts.
                      {' '}Nothing was changed without you. Ask me anything, or pick a starting point.
                    </p>

                    <div style={{
                      display: 'grid',
                      gridTemplateColumns: '1fr 1fr',
                      gap: 'var(--space-sm)',
                      textAlign: 'left',
                    }}>
                      {[
                        { label: 'Catch me up', desc: 'What changed and what needs your call', scenario: 'return_review' },
                        { label: 'What should I do first?', desc: 'Priority accounts with ready-to-send drafts', scenario: 'morning_brief' },
                        { label: 'Anyone I\'m losing?', desc: 'Accounts going cold, ranked by urgency', scenario: 'who_gone_dark' },
                        { label: 'How should I sell this?', desc: 'Problem → readiness → first move', scenario: 'opportunity_shape' },
                      ].map((item) => (
                        <button
                          key={item.scenario}
                          onClick={() => {
                            const s = SCENARIOS.find(s => s.id === item.scenario);
                            if (s) loadScenario(s);
                          }}
                          style={{
                            padding: 'var(--space-md) var(--space-lg)',
                            background: 'var(--bg-tertiary)',
                            border: '1px solid var(--border)',
                            borderRadius: 'var(--radius-lg)',
                            cursor: 'pointer',
                            textAlign: 'left',
                            transition: 'all var(--transition-base)',
                            fontFamily: 'var(--font-sans)',
                          }}
                          onMouseEnter={e => {
                            (e.currentTarget as HTMLButtonElement).style.borderColor = 'var(--border-accent)';
                            (e.currentTarget as HTMLButtonElement).style.background = 'var(--accent-subtle)';
                            (e.currentTarget as HTMLButtonElement).style.transform = 'translateY(-2px)';
                          }}
                          onMouseLeave={e => {
                            (e.currentTarget as HTMLButtonElement).style.borderColor = 'var(--border)';
                            (e.currentTarget as HTMLButtonElement).style.background = 'var(--bg-tertiary)';
                            (e.currentTarget as HTMLButtonElement).style.transform = 'translateY(0)';
                          }}
                        >
                          <div style={{
                            fontSize: 'var(--font-size-sm)',
                            fontWeight: 500,
                            color: 'var(--text-primary)',
                            marginBottom: 2,
                            display: 'flex',
                            alignItems: 'center',
                            gap: 6,
                          }}>
                            <Zap size={12} style={{ color: 'var(--accent)' }} />
                            {item.label}
                          </div>
                          <div style={{
                            fontSize: 'var(--font-size-xs)',
                            color: 'var(--text-muted)',
                          }}>
                            {item.desc}
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <ChatStream messages={messages} isTyping={isTyping} />
              )}

              {/* ─── Input ─── */}
              <div className="chat-input-container">
                <div className="chat-input-inner">
                  <div className="chat-input-wrapper">
                    <textarea
                      ref={inputRef}
                      className="chat-input"
                      placeholder="What do you need?"
                      value={inputValue}
                      onChange={e => setInputValue(e.target.value)}
                      onKeyDown={handleKeyDown}
                      rows={1}
                    />
                    <button
                      className="chat-input-send"
                      onClick={() => handleSend()}
                      disabled={!inputValue.trim() || isTyping}
                    >
                      <ArrowUp size={16} />
                    </button>
                  </div>
                  <div className="chat-input-hint">
                    Try: "catch me up" · "anyone I'm losing?" · "tell me about acme"
                  </div>
                </div>
              </div>
            </div>
          )}

          {view === 'audit' && <AuditLog />}
          {view === 'brain' && <BrainBrowser targetSlug={targetAccountSlug} />}
        </main>
      </div>
    </NavigationProvider>
  );
}

export default App;
