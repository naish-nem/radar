import React from 'react';
import { AUDIT_EVENTS } from '../data/mockData';
import { Clock, Filter, Activity } from 'lucide-react';

const EVENT_TYPE_LABELS: Record<string, string> = {
  email_received: 'Email Received',
  email_sent: 'Email Sent',
  stage_classified: 'Stage Classified',
  stage_corrected: 'Stage Corrected',
  call_logged: 'Call Logged',
  commitment_extracted: 'Commitment Found',
  draft_generated: 'Draft Generated',
  draft_approved: 'Draft Sent',
  draft_dismissed: 'Draft Dismissed',
  flag_raised: 'Flag Raised',
  opportunity_shaped: 'Opportunity Shaped',
  readiness_assessed: 'Readiness Assessed',
  constraint_logged: 'Constraint Logged',
  engagement_recommended: 'Engagement Chosen',
  handoff_brief_generated: 'Handoff Prepared',
  review_queue_compiled: 'Review Queue Built',
  suggested_update_created: 'Suggested Update Created',
  suggestion_approved: 'Suggestion Approved',
  suggestion_rejected: 'Suggestion Rejected',
  suggestion_deferred: 'Suggestion Deferred',
  human_edit_applied: 'Human Edit Applied',
  ambiguous_match_flagged: 'Ambiguous Match Flagged',
  conflict_detected: 'Conflict Detected',
  irreversible_action_confirmed: 'Irreversible Action Confirmed',
  morning_brief: 'Morning Brief',
  staleness_computed: 'Staleness Computed',
  compiled_truth_rewritten: 'Truth Rewritten',
  citation_audit: 'Citation Audit',
  reembed: 'Re-embedded',
};

const ACTOR_LABELS: Record<string, string> = {
  watcher: 'Watcher',
  enricher: 'Enricher',
  classifier: 'Classifier',
  drafter: 'Drafter',
  scheduler: 'Scheduler',
  shaper: 'Opportunity Shaper',
  handoff: 'Handoff Writer',
  reviewer: 'Review Queue',
  matcher: 'Matcher',
  dream: 'Dream',
  human: 'Human',
};

export const AuditLog: React.FC = () => {
  const [filter, setFilter] = React.useState<string | null>(null);

  const actors = [...new Set(AUDIT_EVENTS.map(e => e.actor))];
  const filteredEvents = filter
    ? AUDIT_EVENTS.filter(e => e.actor === filter)
    : AUDIT_EVENTS;

  return (
    <div className="audit-log">
      <div className="audit-log-inner">
        <div className="audit-header">
          <div className="audit-title">
            <Activity size={24} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 8 }} />
            Activity
          </div>
          <div className="audit-subtitle">
            Everything that happened, in order. Every action has full provenance
          </div>
        </div>

        <div className="audit-filters">
          <button
            className={`audit-filter ${!filter ? 'active' : ''}`}
            onClick={() => setFilter(null)}
          >
            <Filter size={12} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 4 }} />
            All
          </button>
          {actors.map(actor => (
            <button
              key={actor}
              className={`audit-filter ${filter === actor ? 'active' : ''}`}
              onClick={() => setFilter(filter === actor ? null : actor)}
            >
              {ACTOR_LABELS[actor] || actor}
            </button>
          ))}
        </div>

        <div style={{
          background: 'var(--bg-secondary)',
          border: '1px solid var(--border)',
          borderRadius: 'var(--radius-lg)',
          overflow: 'hidden',
        }}>
          <div className="audit-event" style={{
            background: 'var(--bg-elevated)',
            fontWeight: 500,
            fontSize: 'var(--font-size-xs)',
            color: 'var(--text-muted)',
            textTransform: 'uppercase',
            letterSpacing: '0.06em',
          }}>
            <span><Clock size={10} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 4 }} /> Timestamp</span>
            <span>Type</span>
            <span>Detail</span>
            <span>Actor</span>
          </div>

          {filteredEvents.map(event => (
            <div key={event.id} className="audit-event">
              <span className="audit-event-time">{event.timestamp}</span>
              <span className="audit-event-type">
                {EVENT_TYPE_LABELS[event.eventType] || event.eventType}
              </span>
              <span className="audit-event-detail">
                {event.detail}
                {event.confidence !== undefined && (
                  <span style={{
                    marginLeft: 8,
                    fontFamily: 'var(--font-mono)',
                    fontSize: 'var(--font-size-xs)',
                    color: 'var(--text-muted)',
                  }}>
                    conf {event.confidence.toFixed(2)}
                  </span>
                )}
              </span>
              <span className="audit-event-actor">
                {ACTOR_LABELS[event.actor] || event.actor}
              </span>
            </div>
          ))}
        </div>

        <div style={{
          marginTop: 'var(--space-lg)',
          textAlign: 'center',
          fontSize: 'var(--font-size-xs)',
          color: 'var(--text-muted)',
        }}>
          {filteredEvents.length} events · nothing gets deleted
        </div>
      </div>
    </div>
  );
};
