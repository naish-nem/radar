import React from 'react';

interface TimelineEntry {
  date: string;
  content: string;
  eventId: string;
}

interface Props {
  entries: TimelineEntry[];
}

export const Timeline: React.FC<Props> = ({ entries }) => {
  return (
    <div className="timeline">
      <div style={{
        fontSize: 'var(--font-size-xs)',
        color: 'var(--text-muted)',
        textTransform: 'uppercase',
        letterSpacing: '0.06em',
        marginBottom: 'var(--space-md)',
        paddingLeft: 'var(--space-xl)',
      }}>
        Timeline
      </div>
      {entries.map((entry, i) => {
        const isOpen = entry.content.includes('OPEN');
        return (
          <div
            key={i}
            className="timeline-item"
            style={isOpen ? { background: 'var(--color-warning-dim)', borderRadius: 'var(--radius-sm)', padding: '6px 6px 6px var(--space-xl)' } : undefined}
          >
            <span className="timeline-date">{entry.date}</span>
            <span className="timeline-content">
              {entry.content}
              <span className="citation" style={{ marginLeft: 6, cursor: 'default' }}>
                [{entry.eventId}]
              </span>
            </span>
          </div>
        );
      })}
    </div>
  );
};
