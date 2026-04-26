import React, { useRef, useEffect } from 'react';
import type { Message } from '../data/mockData';
import { DraftCard } from './DraftCard';
import { AccountCard } from './AccountCard';
import { AccountTable } from './AccountTable';
import { Timeline } from './Timeline';
import { ConfirmDialog } from './ConfirmDialog';
import { OpportunityCard } from './OpportunityCard';
import { HandoffCard } from './HandoffCard';
import { ReviewSummaryCard } from './ReviewSummaryCard';
import { ApprovalQueueCard } from './ApprovalQueueCard';
import { SuggestedUpdateCard } from './SuggestedUpdateCard';
import { Radar } from 'lucide-react';

interface Props {
  messages: Message[];
  isTyping?: boolean;
}

// Simple markdown-ish rendering for message content
function renderContent(content: string) {
  if (!content) return null;

  // Split into lines and process
  const lines = content.split('\n');
  return lines.map((line, i) => {
    // Bold
    let processed: React.ReactNode = line;
    const parts = line.split(/(\*\*.*?\*\*)/g);
    if (parts.length > 1) {
      processed = parts.map((part, j) => {
        if (part.startsWith('**') && part.endsWith('**')) {
          return <strong key={j} style={{ color: 'var(--text-primary)', fontWeight: 600 }}>{part.slice(2, -2)}</strong>;
        }
        return part;
      });
    }

    // Inline code
    if (typeof processed === 'string') {
      const codeParts = processed.split(/(`[^`]+`)/g);
      if (codeParts.length > 1) {
        processed = codeParts.map((part, j) => {
          if (part.startsWith('`') && part.endsWith('`')) {
            return (
              <code key={j} style={{
                background: 'var(--bg-active)',
                padding: '1px 5px',
                borderRadius: 3,
                fontFamily: 'var(--font-mono)',
                fontSize: 'var(--font-size-xs)',
                color: 'var(--accent)',
              }}>
                {part.slice(1, -1)}
              </code>
            );
          }
          return part;
        });
      }
    }

    // Citation references [msg_xxx] or [email_xxx] or [call_xxx]
    if (typeof processed === 'string') {
      const citeParts = processed.split(/(\[(?:msg|email|call|evt|correction)_\w+\])/g);
      if (citeParts.length > 1) {
        processed = citeParts.map((part, j) => {
          if (/^\[(?:msg|email|call|evt|correction)_\w+\]$/.test(part)) {
            return (
              <span key={j} className="citation">
                {part}
              </span>
            );
          }
          return part;
        });
      }
    }

    // Lines starting with "—" or "- " as list items
    if (line.startsWith('— ') || line.startsWith('- ')) {
      return (
        <div key={i} style={{ paddingLeft: 12, position: 'relative', marginBottom: 4 }}>
          <span style={{ position: 'absolute', left: 0, color: 'var(--accent)' }}>—</span>
          {typeof processed === 'string' ? processed.replace(/^[—-]\s*/, '') : processed}
        </div>
      );
    }

    // Empty lines as spacing
    if (line.trim() === '') {
      return <div key={i} style={{ height: 8 }} />;
    }

    return <p key={i}>{processed}</p>;
  });
}

export const ChatStream: React.FC<Props> = ({ messages, isTyping }) => {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  return (
    <div className="chat-messages">
      <div className="chat-messages-inner">
        {messages.map((msg) => (
          <div key={msg.id} className={`message ${msg.type}`}>
            <div className="message-header">
              <div className={`message-avatar ${msg.type}`}>
                {msg.type === 'radar' ? <Radar size={13} /> : 'G'}
              </div>
              <span className="message-author">
                {msg.type === 'radar' ? 'Radar' : 'You'}
              </span>
              <span className="message-time">{msg.timestamp}</span>
            </div>

            {msg.content && (
              <div className="message-body">
                {renderContent(msg.content)}
              </div>
            )}

            {/* Render inline components */}
            {msg.components?.map((comp, i) => {
              switch (comp.type) {
                case 'draft_card':
                  return <DraftCard key={i} draft={comp.data} />;
                case 'account_card':
                  return <AccountCard key={i} account={comp.data} />;
                case 'account_table':
                  return <AccountTable key={i} accounts={comp.data} />;
                case 'timeline':
                  return <Timeline key={i} entries={comp.data} />;
                case 'confirm_dialog':
                  return <ConfirmDialog key={i} dialog={comp.data} />;
                case 'opportunity_card':
                  return <OpportunityCard key={i} account={comp.data} />;
                case 'handoff_card':
                  return <HandoffCard key={i} account={comp.data} />;
                case 'review_summary_card':
                  return <ReviewSummaryCard key={i} session={comp.data} />;
                case 'approval_queue_card':
                  return <ApprovalQueueCard key={i} session={comp.data} />;
                case 'suggested_update_card':
                  return <SuggestedUpdateCard key={i} suggestion={comp.data} />;
                default:
                  return null;
              }
            })}
          </div>
        ))}

        {isTyping && (
          <div className="message radar">
            <div className="message-header">
              <div className="message-avatar radar">
                <Radar size={13} />
              </div>
              <span className="message-author">Radar</span>
            </div>
            <div className="typing-indicator">
              <div className="typing-dots">
                <div className="typing-dot" />
                <div className="typing-dot" />
                <div className="typing-dot" />
              </div>
              <span>looking into it...</span>
            </div>
          </div>
        )}

        <div ref={bottomRef} />
      </div>
    </div>
  );
};
