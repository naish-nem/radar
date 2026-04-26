import React from 'react';
import type { Account } from '../data/mockData';
import { BriefcaseBusiness, ClipboardList, CircleHelp, Flag } from 'lucide-react';

interface Props {
  account: Account;
}

export const HandoffCard: React.FC<Props> = ({ account }) => {
  const handoff = account.opportunity.handoffBrief;

  return (
    <div className="handoff-card">
      <div className="handoff-card-header">
        <div className="handoff-card-label">
          <BriefcaseBusiness size={12} /> Consultant handoff
        </div>
        <div className="handoff-card-title">{account.name}</div>
      </div>

      <div className="handoff-card-summary">{handoff.summary}</div>

      <div className="handoff-card-grid">
        <div className="handoff-card-panel">
          <div className="handoff-card-panel-title">
            <ClipboardList size={12} /> What delivery should know
          </div>
          <div className="handoff-card-list">
            {handoff.consultantNeedsToKnow.map((item) => (
              <div key={item} className="handoff-card-list-item">{item}</div>
            ))}
          </div>
        </div>

        <div className="handoff-card-panel">
          <div className="handoff-card-panel-title">
            <CircleHelp size={12} /> Questions to resolve next
          </div>
          <div className="handoff-card-list">
            {handoff.questionsToResolve.map((item) => (
              <div key={item} className="handoff-card-list-item">{item}</div>
            ))}
          </div>
        </div>
      </div>

      <div className="handoff-card-success">
        <div className="handoff-card-panel-title">
          <Flag size={12} /> Success looks like
        </div>
        <div>{handoff.successLooksLike}</div>
      </div>

      <div className="handoff-card-citations">
        Sources:
        {handoff.citations.map((citation, index) => (
          <span key={`${citation.id}-${index}`} className="citation" style={{ marginLeft: 6 }}>
            [{citation.id}]
            <span className="citation-tooltip">{citation.quote}</span>
          </span>
        ))}
      </div>
    </div>
  );
};
