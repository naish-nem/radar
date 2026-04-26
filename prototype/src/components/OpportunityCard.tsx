import React from 'react';
import type { Account, OpportunityConstraint } from '../data/mockData';
import { Lightbulb, Target, Gauge, ArrowRight, TriangleAlert } from 'lucide-react';

interface Props {
  account: Account;
}

const severityLabel: Record<OpportunityConstraint['severity'], string> = {
  critical: 'Critical',
  watch: 'Watch',
  unknown: 'Unknown',
};

export const OpportunityCard: React.FC<Props> = ({ account }) => {
  const { opportunity } = account;
  const topConstraints = opportunity.constraints.slice(0, 3);
  const citations = [
    ...opportunity.businessProblem.citations,
    ...opportunity.recommendedEngagement.citations,
  ].slice(0, 4);

  return (
    <div className="opportunity-card">
      <div className="opportunity-card-header">
        <div>
          <div className="opportunity-card-label">
            <Lightbulb size={12} /> Opportunity Shape
          </div>
          <div className="opportunity-card-title">{account.name}</div>
        </div>
        <div className="opportunity-card-badges">
          <span className={`opportunity-pill signal ${opportunity.qualification.status}`}>
            {opportunity.qualification.label}
          </span>
          <span className={`opportunity-pill readiness ${opportunity.readiness.level}`}>
            {opportunity.readiness.label}
          </span>
        </div>
      </div>

      <div className="opportunity-card-grid">
        <div className="opportunity-card-panel">
          <div className="opportunity-card-panel-title">
            <Target size={12} /> Business problem
          </div>
          <div className="opportunity-card-panel-body">{opportunity.businessProblem.summary}</div>
          <div className="opportunity-card-panel-meta">{opportunity.businessProblem.whyNow}</div>
        </div>

        <div className="opportunity-card-panel">
          <div className="opportunity-card-panel-title">
            <Gauge size={12} /> Readiness
          </div>
          <div className="opportunity-card-panel-body">{opportunity.readiness.summary}</div>
          <div className="opportunity-card-panel-meta">Next: {opportunity.readiness.nextMilestone}</div>
        </div>
      </div>

      <div className="opportunity-card-sell">
        <div className="opportunity-card-panel-title">
          <ArrowRight size={12} /> Sell first
        </div>
        <div className="opportunity-card-sell-title">{opportunity.recommendedEngagement.firstSell}</div>
        <div className="opportunity-card-panel-meta">{opportunity.recommendedEngagement.why}</div>
      </div>

      {topConstraints.length > 0 && (
        <div className="opportunity-card-constraints">
          <div className="opportunity-card-panel-title">
            <TriangleAlert size={12} /> Constraints to watch
          </div>
          <div className="opportunity-card-constraint-list">
            {topConstraints.map((item) => (
              <div key={`${item.category}-${item.label}`} className="opportunity-card-constraint">
                <div className="opportunity-card-constraint-top">
                  <span className={`constraint-pill ${item.severity}`}>{severityLabel[item.severity]}</span>
                  <span className="opportunity-card-constraint-label">{item.label}</span>
                </div>
                <div className="opportunity-card-constraint-detail">{item.detail}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {citations.length > 0 && (
        <div className="opportunity-card-citations">
          Evidence:
          {citations.map((citation, index) => (
            <span key={`${citation.id}-${index}`} className="citation" style={{ marginLeft: 6 }}>
              [{citation.id}]
              <span className="citation-tooltip">{citation.quote}</span>
            </span>
          ))}
        </div>
      )}
    </div>
  );
};
