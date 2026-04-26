// ─── Mock Data matching the Radar spec's sample accounts ───

export type Stage =
  | 'lead'
  | 'qualified'
  | 'discovery'
  | 'proposal'
  | 'negotiation'
  | 'closed_won'
  | 'closed_lost'
  | 'dormant';

export type StatusFlag = 'active' | 'warm' | 'stale' | 'cold';
export type OpportunitySignal = 'urgent_opportunity' | 'forming_opportunity' | 'vague_interest' | 'in_delivery';
export type ReadinessLevel = 'ready_now' | 'nearly_ready' | 'needs_definition' | 'blocked' | 'in_delivery';
export type ConstraintCategory = 'delivery' | 'commercial' | 'stakeholder' | 'timeline' | 'data';
export type ConstraintSeverity = 'critical' | 'watch' | 'unknown';
export type EngagementType =
  | 'proposal_close'
  | 'paid_discovery'
  | 'pilot'
  | 'roi_workshop'
  | 'commercial_unblock'
  | 'delivery_expansion';

export interface Citation {
  type: string;
  id: string;
  quote: string;
}

export interface OpportunityConstraint {
  category: ConstraintCategory;
  severity: ConstraintSeverity;
  label: string;
  detail: string;
  citations: Citation[];
}

export interface OpportunityProfile {
  businessProblem: {
    summary: string;
    pains: string[];
    desiredOutcome: string;
    whyNow: string;
    citations: Citation[];
  };
  qualification: {
    status: OpportunitySignal;
    label: string;
    verdict: string;
    indicators: string[];
    risks: string[];
    citations: Citation[];
  };
  readiness: {
    level: ReadinessLevel;
    label: string;
    summary: string;
    strengths: string[];
    gaps: string[];
    nextMilestone: string;
    citations: Citation[];
  };
  constraints: OpportunityConstraint[];
  recommendedEngagement: {
    type: EngagementType;
    label: string;
    firstSell: string;
    why: string;
    nextMove: string;
    citations: Citation[];
  };
  handoffBrief: {
    summary: string;
    consultantNeedsToKnow: string[];
    questionsToResolve: string[];
    successLooksLike: string;
    citations: Citation[];
  };
}

export interface Account {
  id: string;
  name: string;
  slug: string;
  stage: Stage;
  statusFlag: StatusFlag;
  daysSilent: number;
  champion: string;
  championRole: string;
  decisionMakers: string[];
  budget: string | null;
  lastContact: string;
  stageConfidence: number;
  stageSource: string;
  tags: string[];
  openThreads: { title: string; detail: string }[];
  timeline: { date: string; content: string; eventId: string }[];
  compiledTruth: string;
  opportunity: OpportunityProfile;
}

export interface Message {
  id: string;
  type: 'radar' | 'user';
  content: string;
  timestamp: string;
  components?: ChatComponent[];
}

export type ChatComponent =
  | { type: 'draft_card'; data: DraftCard }
  | { type: 'account_card'; data: Account }
  | { type: 'account_table'; data: Account[] }
  | { type: 'confirm_dialog'; data: ConfirmDialog }
  | { type: 'timeline'; data: { date: string; content: string; eventId: string }[] }
  | { type: 'opportunity_card'; data: Account }
  | { type: 'handoff_card'; data: Account }
  | { type: 'review_summary_card'; data: ReviewSession }
  | { type: 'approval_queue_card'; data: ReviewSession }
  | { type: 'suggested_update_card'; data: SuggestedUpdate };

export interface DraftCard {
  id: string;
  subject: string;
  body: string;
  reasoning: string;
  citations: Citation[];
  confidence: number;
  account: string;
}

export interface ConfirmDialog {
  title: string;
  body: string;
  confirmLabel: string;
  cancelLabel: string;
}

export type ReviewCategory =
  | 'stage_change'
  | 'problem_framing'
  | 'readiness_constraint'
  | 'stakeholder'
  | 'commitment'
  | 'engagement_recommendation'
  | 'handoff_refresh'
  | 'ambiguous_match'
  | 'conflict_resolution'
  | 'outbound_draft';

export type ReviewRisk = 'high' | 'medium' | 'low';
export type ReviewLane = 'needs_approval' | 'ready_to_act' | 'blocked' | 'ambiguous';

export interface ReviewEvidence {
  source: string;
  label: string;
  detail: string;
  citations: Citation[];
}

export interface SuggestedTruthDiff {
  field: string;
  before: string;
  after: string;
}

export interface SuggestedUpdate {
  id: string;
  accountId?: string;
  accountName: string;
  category: ReviewCategory;
  risk: ReviewRisk;
  lane: ReviewLane;
  title: string;
  observedEvidence: ReviewEvidence[];
  proposedMeaning: string;
  diffs: SuggestedTruthDiff[];
  rationale: string;
  recommendedAction: string;
  batchable?: boolean;
  irreversible?: boolean;
}

export interface ReturnItem {
  id: string;
  accountName: string;
  title: string;
  detail: string;
  citations: Citation[];
}

export interface ReviewSession {
  id: string;
  since: string;
  observedCount: number;
  changedAccounts: string[];
  suggestions: SuggestedUpdate[];
  readyToAct: ReturnItem[];
  blocked: ReturnItem[];
  ambiguous: ReturnItem[];
}

export interface AuditEvent {
  id: string;
  timestamp: string;
  eventType: string;
  actor: string;
  detail: string;
  accountName?: string;
  confidence?: number;
}

// ─── Stage config ───
export const STAGE_CONFIG: Record<Stage, { label: string; sla: number | null; coldThreshold: number | null }> = {
  lead: { label: 'Lead', sla: 7, coldThreshold: 14 },
  qualified: { label: 'Qualified', sla: 5, coldThreshold: 10 },
  discovery: { label: 'Discovery', sla: 5, coldThreshold: 10 },
  proposal: { label: 'Proposal', sla: 3, coldThreshold: 6 },
  negotiation: { label: 'Negotiation', sla: 2, coldThreshold: 4 },
  closed_won: { label: 'Won', sla: null, coldThreshold: null },
  closed_lost: { label: 'Lost', sla: null, coldThreshold: null },
  dormant: { label: 'Dormant', sla: 30, coldThreshold: null },
};

const cite = (id: string, quote: string, type = 'event'): Citation => ({ type, id, quote });

const evidence = (source: string, label: string, detail: string, citations: Citation[]): ReviewEvidence => ({
  source,
  label,
  detail,
  citations,
});

const truthDiff = (field: string, before: string, after: string): SuggestedTruthDiff => ({
  field,
  before,
  after,
});

const constraint = (
  category: ConstraintCategory,
  severity: ConstraintSeverity,
  label: string,
  detail: string,
  citations: Citation[],
): OpportunityConstraint => ({
  category,
  severity,
  label,
  detail,
  citations,
});

// ─── Sample Accounts (from spec §7) ───
export const ACCOUNTS: Account[] = [
  {
    id: 'acc_001',
    name: 'Acme Corp',
    slug: 'acme-corp',
    stage: 'proposal',
    statusFlag: 'cold',
    daysSilent: 8,
    champion: 'Jane Doe',
    championRole: 'CTO',
    decisionMakers: ['Jane Doe (CTO)', 'Tom Park (CFO)'],
    budget: '$120k',
    lastContact: '2026-04-09',
    stageConfidence: 0.87,
    stageSource: 'Classified April 2 from email_142',
    tags: ['enterprise', 'fintech', 'proposal-stage'],
    openThreads: [
      { title: 'Pricing clarification owed to Jane', detail: 'She asked April 9 whether proposal pricing includes discovery phase. No answer yet.' },
      { title: 'SOW draft promised by April 20', detail: 'Commitment from our side, call_018.' },
    ],
    timeline: [
      { date: '2026-02-14', content: 'Intro call, Jane requested follow-up materials', eventId: 'call_012' },
      { date: '2026-02-28', content: 'Sent capabilities deck', eventId: 'email_089' },
      { date: '2026-03-15', content: 'Discovery call #1, Tom joined', eventId: 'call_014' },
      { date: '2026-04-02', content: 'Discovery call #2, moved to Proposal', eventId: 'call_018' },
      { date: '2026-04-02', content: 'Budget confirmed $120k', eventId: 'call_018' },
      { date: '2026-04-09', content: 'Jane emailed pricing question — OPEN', eventId: 'email_142' },
      { date: '2026-04-17', content: 'Classified Proposal with confidence 0.87', eventId: 'classifier_evt' },
    ],
    compiledTruth: 'Fintech company, 800 employees, NYC. Primary contact Jane Doe (CTO). Currently evaluating a Q2 platform migration. Hit Proposal stage April 2 after discovery call. Budget confirmed ($120k). Waiting on pricing-line-item clarification (open thread since April 9 — 8 days silent).',
    opportunity: {
      businessProblem: {
        summary: 'Acme is trying to de-risk a Q2 platform migration and needs the work broken into something finance and engineering can both approve.',
        pains: [
          'Migration scope is still fuzzy at the line-item level.',
          'Commercial packaging is unclear enough that discovery may be getting conflated with full delivery.',
        ],
        desiredOutcome: 'A scoped migration plan with a clear discovery package, priced outputs, and an implementation path they can approve.',
        whyNow: 'The account is already in proposal-shaped conversations and Jane escalated a pricing question instead of asking for general AI education.',
        citations: [
          cite('call_018', 'Discovery call #2, moved to Proposal'),
          cite('email_142', 'Does your pricing include the discovery phase?', 'message'),
        ],
      },
      qualification: {
        status: 'urgent_opportunity',
        label: 'Real + urgent',
        verdict: 'This looks like a real buying motion, not vague AI curiosity: there is budget, an active champion, CFO involvement, and a concrete commercial blocker.',
        indicators: [
          'Budget confirmed at $120k',
          'CTO champion and CFO engaged',
          'Specific pricing-line-item question on an open thread',
        ],
        risks: [
          'We may over-sell implementation before the customer agrees on the discovery boundary.',
        ],
        citations: [
          cite('call_018', 'Budget confirmed $120k'),
          cite('call_014', 'Tom joined discovery call #1'),
          cite('email_142', 'Jane emailed pricing question — OPEN'),
        ],
      },
      readiness: {
        level: 'nearly_ready',
        label: 'Near-ready',
        summary: 'Commercially serious and internally sponsored, but not handoff-ready until scope and packaging are tightened.',
        strengths: [
          'Named champion and finance stakeholder',
          'Budget signal is explicit',
          'Open thread is about how to buy, not whether to explore AI',
        ],
        gaps: [
          'Discovery vs implementation boundary is still blurry',
          'SOW still owed from our side',
        ],
        nextMilestone: 'Resolve pricing ambiguity and convert the thread into a signed discovery package or scoped SOW review.',
        citations: [
          cite('email_142', 'whether proposal pricing includes discovery phase'),
          cite('call_018', 'SOW draft promised by April 20'),
        ],
      },
      constraints: [
        constraint(
          'commercial',
          'critical',
          'Pricing ambiguity',
          'Jane is asking whether discovery is included in the quoted work, which means the current commercial package is still confusing.',
          [cite('email_142', 'Does your pricing include the discovery phase?', 'message')],
        ),
        constraint(
          'delivery',
          'watch',
          'Scope still needs an SOW anchor',
          'We owe an SOW draft by April 20, which suggests delivery shape is not yet concrete enough for handoff.',
          [cite('call_018', 'SOW draft promised by April 20')],
        ),
        constraint(
          'stakeholder',
          'watch',
          'Finance scrutiny is already present',
          'Tom Park is in the buying circle, so loose packaging or fuzzy outputs will likely stall approval.',
          [cite('call_014', 'Tom joined')],
        ),
      ],
      recommendedEngagement: {
        type: 'paid_discovery',
        label: 'Sell a paid migration discovery first',
        firstSell: 'Paid migration discovery plus architecture/SOW package',
        why: 'A discovery-first offer resolves the pricing question, narrows the migration scope, and gives the delivery team a clean handoff instead of forcing a premature full implementation proposal.',
        nextMove: 'Reply to Jane with a clear discovery-price answer and offer a short call to lock the outputs, owners, and timing for the discovery package.',
        citations: [
          cite('email_142', 'pricing question'),
          cite('call_018', 'Q2 platform migration'),
        ],
      },
      handoffBrief: {
        summary: 'Treat Acme as a commercially real opportunity that still needs scoping discipline. Delivery should prepare for a discovery motion, not a blind implementation kickoff.',
        consultantNeedsToKnow: [
          'Jane is the technical champion; Tom Park will care about pricing clarity and deliverable boundaries.',
          'The migration initiative is real and budgeted, but the current proposal language is creating confusion.',
          'You will likely need to make the discovery outputs concrete enough that finance sees the path to implementation.',
        ],
        questionsToResolve: [
          'What exact discovery outputs would Acme buy first?',
          'What dependencies or systems are in scope for the Q2 migration?',
          'Does Tom need a revised commercial package before advancing?',
        ],
        successLooksLike: 'Acme agrees to a paid discovery with defined outputs, a short start window, and a clear bridge into implementation.',
        citations: [
          cite('call_018', 'Budget confirmed $120k'),
          cite('email_142', 'pricing question'),
        ],
      },
    },
  },
  {
    id: 'acc_002',
    name: 'Zenith Corp',
    slug: 'zenith-corp',
    stage: 'negotiation',
    statusFlag: 'warm',
    daysSilent: 3,
    champion: 'Sarah Chen',
    championRole: 'VP Engineering',
    decisionMakers: ['Sarah Chen (VP Eng)', 'Marcus Lee (CEO)'],
    budget: '$85k',
    lastContact: '2026-04-14',
    stageConfidence: 0.92,
    stageSource: 'Classified April 14 from msg_201',
    tags: ['fintech', 'negotiation-stage', 'msa-review'],
    openThreads: [
      { title: 'Revised MSA terms need review', detail: 'They sent revised MSA terms April 14. We haven\'t replied.' },
    ],
    timeline: [
      { date: '2026-01-20', content: 'Inbound lead via referral from Meadowlark', eventId: 'email_045' },
      { date: '2026-02-05', content: 'Intro call with Sarah', eventId: 'call_008' },
      { date: '2026-02-22', content: 'Technical deep-dive, Marcus joined', eventId: 'call_011' },
      { date: '2026-03-10', content: 'Proposal sent ($85k)', eventId: 'email_112' },
      { date: '2026-03-28', content: 'Sarah confirmed budget approved, procurement next', eventId: 'email_156' },
      { date: '2026-04-14', content: 'Sent revised MSA terms — awaiting our response', eventId: 'msg_201' },
    ],
    compiledTruth: 'Fintech infrastructure company, 300 employees, SF. VP Eng Sarah Chen championing internally. MSA terms sent April 14 — they\'re moving fast. Budget approved ($85k), procurement initiated. High-priority: respond to MSA terms before they cool.',
    opportunity: {
      businessProblem: {
        summary: 'Zenith is trying to get an infrastructure modernization initiative over the legal/procurement line without losing momentum.',
        pains: [
          'Commercial/legal cycles can slow down a deal that is otherwise ready to move.',
          'Executive urgency is high enough that response latency from us now looks risky.',
        ],
        desiredOutcome: 'A clean contract path into the implementation they already want to buy.',
        whyNow: 'They already approved budget and initiated procurement, so the opportunity is now about execution readiness rather than interest generation.',
        citations: [
          cite('email_156', 'budget approved, procurement next'),
          cite('msg_201', 'Sent revised MSA terms — awaiting our response'),
        ],
      },
      qualification: {
        status: 'urgent_opportunity',
        label: 'Real + urgent',
        verdict: 'Zenith is well past curiosity. The buying team, budget, and commercial process are all active.',
        indicators: [
          'Budget approved',
          'CEO involved in technical deep-dive',
          'Customer sent revised MSA terms unprompted',
        ],
        risks: [
          'Silence from our side can create avoidable trust erosion at the finish line.',
        ],
        citations: [
          cite('call_011', 'Marcus joined'),
          cite('email_156', 'budget approved'),
          cite('msg_201', 'revised MSA terms'),
        ],
      },
      readiness: {
        level: 'ready_now',
        label: 'Ready now',
        summary: 'The customer is ready to execute; the main blocker is our speed on commercial/legal response.',
        strengths: [
          'Decision makers engaged',
          'Budget approved',
          'Procurement motion underway',
        ],
        gaps: [
          'Need rapid response on contract redlines',
        ],
        nextMilestone: 'Return comments on the revised MSA and keep procurement moving toward signature.',
        citations: [
          cite('email_156', 'procurement next'),
          cite('msg_201', 'awaiting our response'),
        ],
      },
      constraints: [
        constraint(
          'commercial',
          'critical',
          'MSA response lag',
          'Revised MSA terms have been sitting since April 14 and that is the clearest blocker in the account.',
          [cite('msg_201', 'Sent revised MSA terms — awaiting our response')],
        ),
        constraint(
          'stakeholder',
          'watch',
          'Executive momentum is sensitive to drag',
          'Marcus has already shown up, so perceived slowness can become a signal that we are not ready to deliver.',
          [cite('call_011', 'Marcus joined')],
        ),
      ],
      recommendedEngagement: {
        type: 'proposal_close',
        label: 'Sell the core implementation now',
        firstSell: 'Close the implementation engagement, not another workshop',
        why: 'The customer has already done the evaluation work. Extra discovery would slow the motion and create unnecessary friction.',
        nextMove: 'Respond on the MSA, confirm implementation assumptions, and tee up delivery kickoff planning.',
        citations: [
          cite('email_156', 'budget approved'),
          cite('msg_201', 'revised MSA terms'),
        ],
      },
      handoffBrief: {
        summary: 'This is a close-stage account. Delivery should be prepared for kickoff readiness, legal nuance, and a fast-moving buyer.',
        consultantNeedsToKnow: [
          'Sarah is the day-to-day champion and Marcus is aware enough to influence urgency.',
          'Budget is approved; procurement is active.',
          'Anything ambiguous in implementation assumptions should be surfaced before signature, not after.',
        ],
        questionsToResolve: [
          'What redlines materially affect delivery obligations or timeline?',
          'Are there any implementation assumptions we need to restate before kickoff?',
        ],
        successLooksLike: 'Signed paper plus a clean kickoff conversation with no hidden delivery surprises.',
        citations: [
          cite('email_156', 'budget approved'),
          cite('msg_201', 'revised MSA terms'),
        ],
      },
    },
  },
  {
    id: 'acc_003',
    name: 'Harper Industries',
    slug: 'harper-industries',
    stage: 'discovery',
    statusFlag: 'active',
    daysSilent: 1,
    champion: 'Sarah Mills',
    championRole: 'Head of Ops',
    decisionMakers: ['Sarah Mills (Head of Ops)', 'David Harper (Founder)'],
    budget: null,
    lastContact: '2026-04-16',
    stageConfidence: 0.74,
    stageSource: 'Human correction April 15',
    tags: ['manufacturing', 'discovery-stage'],
    openThreads: [
      { title: 'May start date discussed', detail: 'Sarah mentioned wanting to start in May during call April 16.' },
    ],
    timeline: [
      { date: '2026-03-01', content: 'Cold outreach sent', eventId: 'email_067' },
      { date: '2026-03-08', content: 'Sarah replied, interested in ops automation', eventId: 'email_072' },
      { date: '2026-03-20', content: 'Discovery call #1', eventId: 'call_015' },
      { date: '2026-04-03', content: 'Stage corrected: Qualified → Discovery (human)', eventId: 'correction_003' },
      { date: '2026-04-10', content: 'Follow-up email on integration questions', eventId: 'email_148' },
      { date: '2026-04-16', content: 'Call — Sarah wants to start in May', eventId: 'call_0419' },
    ],
    compiledTruth: 'Manufacturing company, 150 employees, Chicago. Sarah Mills (Head of Ops) is champion. Interested in ops automation. Stage has been manually corrected 3x (classifier keeps pushing to Qualified, human corrects to Discovery). Sarah expressed desire to start in May during April 16 call.',
    opportunity: {
      businessProblem: {
        summary: 'Harper wants to use AI-driven ops automation to remove manual manufacturing workflow pain and start seeing change in May.',
        pains: [
          'Operational workflows are manual enough that Sarah is pushing for a near-term start.',
          'Integration questions still suggest the exact delivery shape is not resolved.',
        ],
        desiredOutcome: 'A clear automation scope, integration plan, and realistic start package for May.',
        whyNow: 'The buyer is naming a start window, which is stronger than generic interest, but the work still needs definition.',
        citations: [
          cite('email_072', 'interested in ops automation'),
          cite('call_0419', 'Sarah wants to start in May'),
        ],
      },
      qualification: {
        status: 'forming_opportunity',
        label: 'Real but still forming',
        verdict: 'There is a real business problem and urgency signal, but the buying motion is still early enough that we should shape it rather than rush to full proposal.',
        indicators: [
          'Champion is engaged and naming timing',
          'Integration questions point to active problem-solving',
        ],
        risks: [
          'Budget is still unspoken',
          'Classifier noise shows the account is easy to over-read',
        ],
        citations: [
          cite('email_148', 'integration questions'),
          cite('call_0419', 'wants to start in May'),
          cite('correction_003', 'Stage corrected: Qualified → Discovery (human)'),
        ],
      },
      readiness: {
        level: 'needs_definition',
        label: 'Needs definition',
        summary: 'The timing is promising, but the account still needs tighter scoping, a budget conversation, and agreed first-phase outputs.',
        strengths: [
          'A named champion with urgency',
          'Buyer is discussing implementation timing, not just ideas',
        ],
        gaps: [
          'Budget not discussed',
          'Integration scope not settled',
          'Stage has repeatedly needed human correction',
        ],
        nextMilestone: 'Turn the May-start interest into a scoped diagnostic or pilot with explicit outcomes and ownership.',
        citations: [
          cite('call_0419', 'start in May'),
          cite('email_148', 'integration questions'),
        ],
      },
      constraints: [
        constraint(
          'delivery',
          'critical',
          'Integration scope is still unclear',
          'The account is actively asking integration questions, which means delivery cannot yet estimate work confidently.',
          [cite('email_148', 'Follow-up email on integration questions')],
        ),
        constraint(
          'commercial',
          'unknown',
          'No budget signal yet',
          'There is no budget evidence in the current record.',
          [cite('email_072', 'interested in ops automation')],
        ),
        constraint(
          'stakeholder',
          'watch',
          'Buying motion may be single-threaded',
          'Sarah is carrying the motion; founder involvement is listed but not evidenced in recent events.',
          [cite('call_015', 'Discovery call #1')],
        ),
      ],
      recommendedEngagement: {
        type: 'paid_discovery',
        label: 'Sell a scoped ops diagnostic first',
        firstSell: 'Diagnostic sprint for ops automation scope and integration plan',
        why: 'The customer is motivated, but a diagnostic-first package is the safest way to convert timing energy into a real handoff-ready opportunity.',
        nextMove: 'Send a recap with the May goal, propose the diagnostic outputs, and pressure-test budget and stakeholders on the next call.',
        citations: [
          cite('call_0419', 'Sarah wants to start in May'),
          cite('email_148', 'integration questions'),
        ],
      },
      handoffBrief: {
        summary: 'Delivery should expect a promising but still ambiguous automation opportunity. The immediate job is scoping and feasibility, not promising a full rollout.',
        consultantNeedsToKnow: [
          'Sarah is a strong operator-style champion pushing for a May start.',
          'The real shaping work is around integrations and defining a credible first phase.',
          'The account history shows stage inflation risk, so keep claims evidence-backed.',
        ],
        questionsToResolve: [
          'Which workflows are the first automation target?',
          'What systems and data sources would need to connect?',
          'Who besides Sarah needs to approve spend and rollout timing?',
        ],
        successLooksLike: 'A signed diagnostic or pilot with named workflows, technical dependencies, and an agreed success metric for the first phase.',
        citations: [
          cite('call_0419', 'wants to start in May'),
          cite('correction_003', 'human correction'),
        ],
      },
    },
  },
  {
    id: 'acc_004',
    name: 'Fieldstone Partners',
    slug: 'fieldstone-partners',
    stage: 'discovery',
    statusFlag: 'warm',
    daysSilent: 4,
    champion: 'Alex Rivera',
    championRole: 'Managing Director',
    decisionMakers: ['Alex Rivera (MD)'],
    budget: null,
    lastContact: '2026-04-13',
    stageConfidence: 0.81,
    stageSource: 'Classified April 8 from email_135',
    tags: ['consulting', 'discovery-stage'],
    openThreads: [
      { title: 'Budget cycle closes July 1', detail: 'Alex mentioned budget cycle constraint — need to move before July.' },
    ],
    timeline: [
      { date: '2026-03-05', content: 'Intro via LinkedIn message', eventId: 'email_074' },
      { date: '2026-03-18', content: 'First call with Alex', eventId: 'call_013' },
      { date: '2026-04-02', content: 'Alex mentioned budget cycle closes July 1', eventId: 'email_130' },
      { date: '2026-04-08', content: 'Sent case studies', eventId: 'email_135' },
      { date: '2026-04-13', content: 'Alex replied — wants to discuss scope', eventId: 'email_160' },
    ],
    compiledTruth: 'Consulting firm, 80 employees, Boston. Alex Rivera (MD) is sole decision maker so far. Budget cycle closes July 1 — urgency baked in. Interested in AI-powered research tooling. Responded positively to case studies.',
    opportunity: {
      businessProblem: {
        summary: 'Fieldstone wants AI-powered research tooling that sharpens consultant output before its budget window closes.',
        pains: [
          'They need value quickly enough to justify spend before July 1.',
          'Scope is still vague enough that they want another discussion before committing.',
        ],
        desiredOutcome: 'A focused first engagement that proves research acceleration value fast and fits the current budget cycle.',
        whyNow: 'Alex explicitly surfaced a budget deadline and then asked to discuss scope, which is a sign of real evaluation pressure.',
        citations: [
          cite('email_130', 'budget cycle closes July 1'),
          cite('email_160', 'wants to discuss scope'),
        ],
      },
      qualification: {
        status: 'forming_opportunity',
        label: 'Real with deadline pressure',
        verdict: 'This is more than curiosity because there is timing pressure and an active scope conversation, but it remains single-threaded and lightly defined.',
        indicators: [
          'Budget-cycle constraint is explicit',
          'Positive response to case studies',
          'Follow-up conversation is about scope',
        ],
        risks: [
          'Only one decision maker is active in the record',
          'No budget amount yet',
        ],
        citations: [
          cite('email_130', 'budget cycle closes July 1'),
          cite('email_135', 'Sent case studies'),
          cite('email_160', 'wants to discuss scope'),
        ],
      },
      readiness: {
        level: 'nearly_ready',
        label: 'Near-ready',
        summary: 'There is enough urgency to shape a first engagement now, but it should be tightly scoped and executive-friendly.',
        strengths: [
          'Strong timing signal',
          'Champion is already moving to scope discussion',
        ],
        gaps: [
          'Single-threaded stakeholder map',
          'First use case still needs sharper definition',
        ],
        nextMilestone: 'Convert the scope discussion into a small paid strategy or pilot decision before the July budget window closes.',
        citations: [
          cite('email_160', 'wants to discuss scope'),
          cite('email_130', 'before July'),
        ],
      },
      constraints: [
        constraint(
          'timeline',
          'critical',
          'Budget window closes July 1',
          'Delay matters because the internal spend window is already known.',
          [cite('email_130', 'budget cycle closes July 1')],
        ),
        constraint(
          'stakeholder',
          'watch',
          'Single-threaded account',
          'Alex is the only decision maker evidenced so far.',
          [cite('call_013', 'First call with Alex')],
        ),
      ],
      recommendedEngagement: {
        type: 'pilot',
        label: 'Sell a narrowly-scoped research pilot',
        firstSell: 'Pilot focused on one research workflow or team',
        why: 'A small pilot fits the budget-cycle pressure better than a broad AI program and gives the customer something concrete to approve quickly.',
        nextMove: 'Use the scope call to pin down one workflow, success metric, and sponsor path, then package a pilot before June.',
        citations: [
          cite('email_130', 'budget cycle closes July 1'),
          cite('email_160', 'wants to discuss scope'),
        ],
      },
      handoffBrief: {
        summary: 'This is a deadline-shaped pilot opportunity. Delivery should optimize for fast proof, low activation energy, and a strong executive narrative.',
        consultantNeedsToKnow: [
          'Alex is the operative buyer and likely needs something easy to champion internally.',
          'The July 1 budget constraint should influence packaging and timing.',
          'Scope discipline matters more than feature breadth.',
        ],
        questionsToResolve: [
          'Which research workflow is the sharpest first use case?',
          'Who else has to sign off before budget closes?',
          'What success metric would make expansion obvious?',
        ],
        successLooksLike: 'A pilot gets approved quickly enough to start before the budget window closes and produces a clear expansion story.',
        citations: [
          cite('email_130', 'budget cycle closes July 1'),
          cite('email_160', 'wants to discuss scope'),
        ],
      },
    },
  },
  {
    id: 'acc_005',
    name: 'Meadowlark',
    slug: 'meadowlark',
    stage: 'closed_won',
    statusFlag: 'active',
    daysSilent: 0,
    champion: 'Patricia Nguyen',
    championRole: 'CTO',
    decisionMakers: ['Patricia Nguyen (CTO)', 'James Wu (CEO)'],
    budget: '$200k',
    lastContact: '2026-04-17',
    stageConfidence: 1,
    stageSource: 'Human marked won March 15',
    tags: ['healthcare', 'won', 'reference-account'],
    openThreads: [],
    timeline: [
      { date: '2025-11-10', content: 'First contact, inbound via website', eventId: 'email_001' },
      { date: '2025-12-05', content: 'Discovery #1', eventId: 'call_002' },
      { date: '2026-01-15', content: 'Proposal sent ($200k)', eventId: 'email_034' },
      { date: '2026-02-10', content: 'Negotiation — MSA finalized', eventId: 'email_056' },
      { date: '2026-03-15', content: 'Contract signed — Won', eventId: 'evt_won_001' },
      { date: '2026-04-17', content: 'Kickoff meeting scheduled', eventId: 'email_170' },
    ],
    compiledTruth: 'Healthcare tech, 400 employees, Austin. Signed $200k contract March 15. Implementation underway. Patricia championed internally. Reference account — referred Zenith Corp.',
    opportunity: {
      businessProblem: {
        summary: 'Meadowlark already converted; the current motion is successful delivery and possible expansion.',
        pains: [
          'Implementation needs to stay on track so the account remains reference-worthy.',
        ],
        desiredOutcome: 'Strong delivery outcomes and future expansion leverage.',
        whyNow: 'The opportunity is no longer qualification-focused; it is about delivery readiness.',
        citations: [
          cite('evt_won_001', 'Contract signed — Won'),
          cite('email_170', 'Kickoff meeting scheduled'),
        ],
      },
      qualification: {
        status: 'in_delivery',
        label: 'In delivery',
        verdict: 'No shaping needed for initial sale; use as a delivery and expansion reference.',
        indicators: [
          'Contract signed',
          'Kickoff scheduled',
        ],
        risks: [],
        citations: [
          cite('evt_won_001', 'Won'),
          cite('email_170', 'Kickoff meeting scheduled'),
        ],
      },
      readiness: {
        level: 'in_delivery',
        label: 'Implementation live',
        summary: 'This account is handoff-complete for the initial engagement.',
        strengths: [
          'Signed contract',
          'Clear executive and technical sponsors',
        ],
        gaps: [],
        nextMilestone: 'Deliver well and watch for expansion or reference opportunities.',
        citations: [
          cite('evt_won_001', 'Contract signed'),
        ],
      },
      constraints: [
        constraint(
          'delivery',
          'watch',
          'Reference-account quality matters',
          'Execution quality here influences referrals and expansion potential.',
          [cite('email_170', 'Kickoff meeting scheduled')],
        ),
      ],
      recommendedEngagement: {
        type: 'delivery_expansion',
        label: 'Deliver cleanly, then expand',
        firstSell: 'N/A — implementation already sold',
        why: 'The initial buying motion is complete.',
        nextMove: 'Use delivery milestones to tee up expansion or referral asks later.',
        citations: [
          cite('evt_won_001', 'Won'),
        ],
      },
      handoffBrief: {
        summary: 'Reference account in active delivery.',
        consultantNeedsToKnow: [
          'This account already validates the buying path for similar customers.',
        ],
        questionsToResolve: [
          'What future expansion wedge should we watch for?',
        ],
        successLooksLike: 'A successful implementation and reusable proof for future BD.',
        citations: [
          cite('evt_won_001', 'Won'),
        ],
      },
    },
  },
  {
    id: 'acc_006',
    name: 'Crestline Digital',
    slug: 'crestline-digital',
    stage: 'lead',
    statusFlag: 'stale',
    daysSilent: 12,
    champion: 'Mike Torres',
    championRole: 'Director of Innovation',
    decisionMakers: ['Mike Torres (Dir. Innovation)'],
    budget: null,
    lastContact: '2026-04-05',
    stageConfidence: 0.65,
    stageSource: 'Classified April 5',
    tags: ['media', 'lead-stage'],
    openThreads: [
      { title: 'Initial meeting never scheduled', detail: 'Mike requested a call in his reply. No follow-up sent.' },
    ],
    timeline: [
      { date: '2026-03-28', content: 'Cold outreach sent', eventId: 'email_120' },
      { date: '2026-04-05', content: 'Mike replied — interested, wants to talk', eventId: 'email_133' },
    ],
    compiledTruth: 'Digital media company, 200 employees, LA. Mike Torres expressed initial interest April 5 but no follow-up was sent. 12 days silent — at risk of going cold.',
    opportunity: {
      businessProblem: {
        summary: 'Crestline has not yet stated a concrete business problem; the only reliable signal is that Mike wants an exploratory conversation.',
        pains: [
          'Problem framing is missing from the record.',
        ],
        desiredOutcome: 'Get to a first call where the real use case, urgency, and sponsor map can be established.',
        whyNow: 'The account is about to go cold because the initial response never turned into discovery.',
        citations: [
          cite('email_133', 'interested, wants to talk'),
        ],
      },
      qualification: {
        status: 'vague_interest',
        label: 'Vague interest',
        verdict: 'There may be an opportunity here, but today it is still generic interest rather than a qualified buying motion.',
        indicators: [
          'Mike replied positively',
        ],
        risks: [
          'No problem statement',
          'No urgency',
          'No meeting on calendar',
        ],
        citations: [
          cite('email_133', 'would love to chat more about this', 'message'),
        ],
      },
      readiness: {
        level: 'needs_definition',
        label: 'Very early',
        summary: 'Not ready to scope or hand off. The next job is simply to earn a discovery conversation.',
        strengths: [
          'Someone engaged with the outreach',
        ],
        gaps: [
          'No use case defined',
          'No budget',
          'No stakeholder map',
        ],
        nextMilestone: 'Book the first conversation and extract the actual business problem.',
        citations: [
          cite('email_133', 'wants to talk'),
        ],
      },
      constraints: [
        constraint(
          'timeline',
          'critical',
          'Momentum is decaying',
          'Twelve days of silence after a positive reply is the main risk.',
          [cite('email_133', 'wants to talk')],
        ),
        constraint(
          'commercial',
          'unknown',
          'No buying signal yet',
          'No budget or approval path has surfaced.',
          [cite('email_133', 'interested')],
        ),
      ],
      recommendedEngagement: {
        type: 'roi_workshop',
        label: 'Sell the meeting, not the project',
        firstSell: 'Exploratory discovery call to frame the real problem',
        why: 'Anything heavier would be premature. Radar should help turn interest into a defined opportunity before proposing work.',
        nextMove: 'Send a short re-engagement email with two meeting options and one pointed question about the use case.',
        citations: [
          cite('email_133', 'interested, wants to talk'),
        ],
      },
      handoffBrief: {
        summary: 'No delivery handoff yet. If the call gets booked, the consultant should be prepared to diagnose the problem rather than sell a solution immediately.',
        consultantNeedsToKnow: [
          'There is only one lightweight interest signal in the record.',
          'The first call should prioritize use case, urgency, and stakeholder discovery.',
        ],
        questionsToResolve: [
          'What problem is Mike actually trying to solve?',
          'Is there urgency or a live initiative behind the interest?',
          'Who besides Mike would need to care?',
        ],
        successLooksLike: 'A booked call and a real problem statement that can be qualified into a next step.',
        citations: [
          cite('email_133', 'wants to talk'),
        ],
      },
    },
  },
  {
    id: 'acc_007',
    name: 'Northwind Solutions',
    slug: 'northwind-solutions',
    stage: 'qualified',
    statusFlag: 'stale',
    daysSilent: 9,
    champion: 'Lisa Park',
    championRole: 'VP Product',
    decisionMakers: ['Lisa Park (VP Product)', 'Robert Chen (CTO)'],
    budget: null,
    lastContact: '2026-04-08',
    stageConfidence: 0.78,
    stageSource: 'Classified April 8',
    tags: ['saas', 'qualified-stage'],
    openThreads: [
      { title: 'ROI analysis requested', detail: 'Lisa asked for ROI case study specific to SaaS companies. Not sent yet.' },
    ],
    timeline: [
      { date: '2026-03-12', content: 'Intro call via partner referral', eventId: 'call_010' },
      { date: '2026-03-25', content: 'Second call, Robert joined', eventId: 'call_016' },
      { date: '2026-04-08', content: 'Lisa requested SaaS-specific ROI case study', eventId: 'email_140' },
    ],
    compiledTruth: 'SaaS company, 500 employees, Seattle. Lisa Park (VP Product) is champion. Robert Chen (CTO) attended second call. Waiting on ROI case study — 9 days since request. Interest level was high during calls.',
    opportunity: {
      businessProblem: {
        summary: 'Northwind is trying to decide whether an AI initiative can create enough product or platform ROI to justify moving forward.',
        pains: [
          'The buyer needs a business case that matches a SaaS company of their size.',
          'Interest is present, but they cannot progress without quantified proof.',
        ],
        desiredOutcome: 'A credible ROI narrative and a first engagement tied to measurable value.',
        whyNow: 'Lisa explicitly asked for ROI evidence instead of more generic capability material.',
        citations: [
          cite('email_140', 'ROI case study for a SaaS company our size', 'message'),
          cite('call_016', 'Robert joined'),
        ],
      },
      qualification: {
        status: 'forming_opportunity',
        label: 'Real but proof-gated',
        verdict: 'This is a real opportunity if we can answer the business-case question. Without that, it stays warm but unshaped.',
        indicators: [
          'Champion asking for ROI specifics',
          'CTO already participated',
        ],
        risks: [
          'No budget signal yet',
          'We owe the exact proof they requested',
        ],
        citations: [
          cite('email_140', 'ROI case study requested'),
          cite('call_016', 'Robert joined'),
        ],
      },
      readiness: {
        level: 'needs_definition',
        label: 'Proof needed',
        summary: 'Stakeholder interest exists, but execution readiness depends on supplying a believable ROI frame and a first-phase shape.',
        strengths: [
          'Technical stakeholder has engaged',
          'Champion is asking the right qualification question',
        ],
        gaps: [
          'ROI proof still missing',
          'Budget not confirmed',
        ],
        nextMilestone: 'Send the ROI material and use it to steer the next conversation toward a bounded first engagement.',
        citations: [
          cite('email_140', 'ROI case study requested'),
        ],
      },
      constraints: [
        constraint(
          'commercial',
          'critical',
          'Business case is still missing',
          'The account is stalled on the exact ROI proof Lisa requested.',
          [cite('email_140', 'ROI case study requested')],
        ),
        constraint(
          'stakeholder',
          'watch',
          'Need stronger buying consensus',
          'Robert has joined but there is still limited evidence on who else needs to believe the ROI story.',
          [cite('call_016', 'Robert joined')],
        ),
      ],
      recommendedEngagement: {
        type: 'roi_workshop',
        label: 'Sell an ROI-backed scoping workshop',
        firstSell: 'ROI and use-case framing workshop for the first SaaS workflow',
        why: 'A lightweight workshop uses the requested proof to move the account from interest into a scoped business case, which is the most likely blocker to execution readiness.',
        nextMove: 'Send Lisa the SaaS ROI material, then offer a short working session to tailor assumptions and pick the first workflow.',
        citations: [
          cite('email_140', 'ROI case study requested'),
        ],
      },
      handoffBrief: {
        summary: 'Delivery should expect a value-proof conversation first. The buyer is not asking how the system works; they are asking why it pays back.',
        consultantNeedsToKnow: [
          'Lisa needs a credible ROI story; Robert provides technical seriousness but not yet full buying confidence.',
          'The right first engagement is probably analytical and decision-support oriented before implementation.',
        ],
        questionsToResolve: [
          'Which workflow or team is the best ROI wedge?',
          'What baseline metrics does Northwind care about?',
          'Who needs to approve the business case once we provide it?',
        ],
        successLooksLike: 'Northwind buys into a quantified first-phase plan instead of staying in abstract evaluation.',
        citations: [
          cite('email_140', 'ROI case study requested'),
          cite('call_016', 'Robert joined'),
        ],
      },
    },
  },
];

export const RETURN_REVIEW: ReviewSession = {
  id: 'review_session_001',
  since: 'Tuesday · 5:42 PM',
  observedCount: 13,
  changedAccounts: ['Acme Corp', 'Harper Industries', 'Northwind Solutions', 'Fieldstone Partners', 'Zenith Corp'],
  suggestions: [
    {
      id: 'review_001',
      accountId: 'acc_003',
      accountName: 'Harper Industries',
      category: 'stage_change',
      risk: 'high',
      lane: 'needs_approval',
      title: 'Promote Harper from Discovery to Proposal?',
      observedEvidence: [
        evidence('meeting note', 'Buyer named timing', 'Sarah said she wants to start in May during the latest call.', [
          cite('call_0419', 'Sarah wants to start in May'),
        ]),
        evidence('call transcript', 'Commercial language surfaced', 'You promised to send the SOW by Friday during the same conversation.', [
          cite('call_0419', 'We’ll have the SOW to you by this Friday'),
        ]),
      ],
      proposedMeaning: 'Radar suggests the commercial motion may have advanced into Proposal, but it should stay pending because prior Harper classifications were noisy and integration scope is still unresolved.',
      diffs: [
        truthDiff('Stage', 'Discovery (canonical)', 'Proposal (suggested)'),
      ],
      rationale: 'Timing plus deliverable language can indicate proposal-stage momentum, but this is a high-impact change and should not become canonical without human review.',
      recommendedAction: 'Approve only if you believe pricing/scope is now concrete enough to treat Harper as a live proposal.',
    },
    {
      id: 'review_002',
      accountId: 'acc_001',
      accountName: 'Acme Corp',
      category: 'problem_framing',
      risk: 'high',
      lane: 'needs_approval',
      title: 'Sharpen Acme’s problem framing around paid discovery?',
      observedEvidence: [
        evidence('email', 'Commercial confusion is explicit', 'Jane asked whether discovery is included in the quoted pricing.', [
          cite('email_142', 'Does your pricing include the discovery phase?', 'message'),
        ]),
        evidence('call', 'Finance is in the room', 'Tom Park joined discovery and budget was confirmed at $120k.', [
          cite('call_014', 'Tom joined discovery call #1'),
          cite('call_018', 'Budget confirmed $120k'),
        ]),
      ],
      proposedMeaning: 'Radar wants to update Acme from a generic “Q2 platform migration” opportunity into a discovery-first buying problem: they need a scoped migration plan that finance and engineering can both approve.',
      diffs: [
        truthDiff('Problem framing', 'Evaluating a Q2 platform migration', 'Trying to buy a paid migration discovery with clear outputs and line-item clarity'),
      ],
      rationale: 'The new evidence changes how the team should sell the work, not just how the account is described.',
      recommendedAction: 'Approve if this is the sharper buying problem you want the team to align around.',
    },
    {
      id: 'review_003',
      accountId: 'acc_007',
      accountName: 'Northwind Solutions',
      category: 'readiness_constraint',
      risk: 'medium',
      lane: 'needs_approval',
      title: 'Mark Northwind as proof-gated and blocked on ROI material?',
      observedEvidence: [
        evidence('email', 'Buyer asked for business-case proof', 'Lisa requested a SaaS-specific ROI case study and no reply has gone out yet.', [
          cite('email_140', 'Do you have an ROI case study for a SaaS company our size?', 'message'),
        ]),
        evidence('meeting recap', 'Technical stakeholder still engaged', 'Robert joined the second call but no budget or approval path followed.', [
          cite('call_016', 'Robert joined'),
        ]),
      ],
      proposedMeaning: 'Radar suggests lowering readiness until the ROI package lands and treating “missing business case” as the current blocking constraint.',
      diffs: [
        truthDiff('Readiness', 'Qualified and warm enough to progress', 'Not handoff-ready until ROI proof is sent and validated'),
        truthDiff('Constraint', 'Open ROI request', 'Critical blocker: business case still missing'),
      ],
      rationale: 'This is a meaning change: the same evidence now points to a stronger blocker than the account previously carried.',
      recommendedAction: 'Approve if you agree the current blocker is proof, not interest.',
    },
    {
      id: 'review_004',
      accountId: 'acc_004',
      accountName: 'Fieldstone Partners',
      category: 'stakeholder',
      risk: 'low',
      lane: 'needs_approval',
      title: 'Add Emily Shaw (COO) to Fieldstone’s stakeholder map?',
      observedEvidence: [
        evidence('meeting note', 'Implementation owner surfaced', 'Alex said Emily Shaw will evaluate whether the pilot can fit into the July operating plan.', [
          cite('call_052', 'Emily will want to see whether this pilot fits into July operations'),
        ]),
      ],
      proposedMeaning: 'Radar suggests adding Emily Shaw as a delivery-side stakeholder so the account is no longer treated as purely single-threaded.',
      diffs: [
        truthDiff('Stakeholders', 'Alex Rivera only', 'Alex Rivera + Emily Shaw (COO)'),
      ],
      rationale: 'Useful but low-risk; this is a good candidate for batch approval.',
      recommendedAction: 'Batch approve if the note is accurate.',
      batchable: true,
    },
    {
      id: 'review_005',
      accountId: 'acc_003',
      accountName: 'Harper Industries',
      category: 'commitment',
      risk: 'low',
      lane: 'needs_approval',
      title: 'Log “SOW by Friday” as a tracked commitment?',
      observedEvidence: [
        evidence('call transcript', 'New commitment extracted', 'You said the SOW would be sent by Friday during the Harper call.', [
          cite('call_0419', 'We’ll have the SOW to you by this Friday'),
        ]),
      ],
      proposedMeaning: 'Radar wants to add a tracked commitment and surface it in open threads so it remains visible until fulfilled.',
      diffs: [
        truthDiff('Open commitments', 'May start date discussed', 'May start date discussed + SOW promised by Friday'),
      ],
      rationale: 'Low-risk factual extraction, but still needs approval before it becomes canonical.',
      recommendedAction: 'Batch approve if that commitment is accurate.',
      batchable: true,
    },
    {
      id: 'review_006',
      accountId: 'acc_007',
      accountName: 'Northwind Solutions',
      category: 'engagement_recommendation',
      risk: 'medium',
      lane: 'needs_approval',
      title: 'Change first sell for Northwind to an ROI workshop?',
      observedEvidence: [
        evidence('email', 'Buyer is asking for quantified proof', 'Lisa’s request focused on ROI for a SaaS company of their size.', [
          cite('email_140', 'ROI case study for a SaaS company our size', 'message'),
        ]),
      ],
      proposedMeaning: 'Radar recommends switching the next offer from a general discovery motion to an ROI-backed working session that frames the first use case and business case together.',
      diffs: [
        truthDiff('Sell first', 'Standard discovery follow-up', 'ROI and use-case framing workshop'),
      ],
      rationale: 'This affects what the team sells next, so it belongs in review rather than being silently updated.',
      recommendedAction: 'Approve if you want the team aligned on an ROI-first next step.',
    },
    {
      id: 'review_007',
      accountId: 'acc_002',
      accountName: 'Zenith Corp',
      category: 'handoff_refresh',
      risk: 'low',
      lane: 'needs_approval',
      title: 'Refresh Zenith’s consultant handoff brief with legal risk notes?',
      observedEvidence: [
        evidence('email', 'Fresh contract risk surfaced', 'Zenith sent revised MSA terms with new legal language for review.', [
          cite('msg_201', 'Attached revised MSA terms per our discussion', 'message'),
        ]),
      ],
      proposedMeaning: 'Radar suggests refreshing the handoff brief so delivery sees that legal timing, not solution fit, is the live risk now.',
      diffs: [
        truthDiff('Handoff brief', 'Prepare for implementation kickoff', 'Prepare for kickoff, but watch contract redlines and timing sensitivity'),
      ],
      rationale: 'Helpful context refresh with low downside; suitable for batch approval.',
      recommendedAction: 'Batch approve if this matches what delivery should know next.',
      batchable: true,
    },
    {
      id: 'review_008',
      accountName: 'Crestline Digital',
      category: 'ambiguous_match',
      risk: 'medium',
      lane: 'ambiguous',
      title: 'Resolve whether “Crestline Media LLC” belongs to Crestline Digital',
      observedEvidence: [
        evidence('email', 'Domain match is fuzzy', 'An inbound reply signed “Crestline Media LLC” came from mike@crestline.co, which partially matches the existing account.', [
          cite('email_171', 'Signed, Mike Torres — Crestline Media LLC'),
        ]),
      ],
      proposedMeaning: 'Radar found a plausible match but should not merge the message into Crestline Digital without confirmation.',
      diffs: [
        truthDiff('Entity match', 'Unmatched inbound', 'Attach inbound to Crestline Digital'),
      ],
      rationale: 'Entity mistakes poison canonical memory, so ambiguous matches stay blocked until a human resolves them.',
      recommendedAction: 'Confirm the match or reject it before Radar updates the account timeline.',
    },
    {
      id: 'review_009',
      accountId: 'acc_001',
      accountName: 'Acme Corp',
      category: 'conflict_resolution',
      risk: 'high',
      lane: 'blocked',
      title: 'Resolve conflicting signals on whether Acme is actually in Proposal',
      observedEvidence: [
        evidence('classifier', 'New classifier output pushed stage upward', 'Latest inference again tagged Acme as Proposal after the pricing exchange.', [
          cite('evt_208', 'Classifier suggested Proposal from pricing thread'),
        ]),
        evidence('human correction', 'Canonical truth still reflects human override', 'You previously corrected Acme from Proposal back to Discovery.', [
          cite('evt_019', 'Acme Corp: Proposal → Discovery (human correction)'),
        ]),
      ],
      proposedMeaning: 'Radar cannot decide whether the pricing thread signals stage advancement or just unresolved packaging. Canonical truth remains unchanged until the conflict is resolved.',
      diffs: [
        truthDiff('Stage conflict', 'Discovery per human correction', 'Proposal per new classifier suggestion'),
      ],
      rationale: 'Contradictory signals should remain visible and blocked, not auto-merged.',
      recommendedAction: 'Decide which signal should be canonical or defer until more evidence arrives.',
    },
  ],
  readyToAct: [
    {
      id: 'ready_001',
      accountName: 'Zenith Corp',
      title: 'Draft reply is ready once you confirm send',
      detail: 'The MSA-response draft is grounded in the latest customer email and does not update canonical truth until you send it.',
      citations: [
        cite('msg_201', 'Attached revised MSA terms per our discussion', 'message'),
      ],
    },
    {
      id: 'ready_002',
      accountName: 'Acme Corp',
      title: 'Pricing clarification draft is ready',
      detail: 'You can send the reply immediately after review; it does not depend on any blocked account-memory changes.',
      citations: [
        cite('email_142', 'Does your pricing include the discovery phase?', 'message'),
      ],
    },
  ],
  blocked: [
    {
      id: 'blocked_001',
      accountName: 'Acme Corp',
      title: 'Stage conflict remains unresolved',
      detail: 'Classifier output and the last human correction disagree, so canonical stage is still held.',
      citations: [
        cite('evt_208', 'Classifier suggested Proposal from pricing thread'),
        cite('evt_019', 'Acme Corp: Proposal → Discovery (human correction)'),
      ],
    },
  ],
  ambiguous: [
    {
      id: 'ambiguous_001',
      accountName: 'Crestline Digital',
      title: 'Possible entity collision on Crestline inbound',
      detail: 'Radar found a plausible account match but is holding the email outside canonical memory until you confirm it.',
      citations: [
        cite('email_171', 'Signed, Mike Torres — Crestline Media LLC'),
      ],
    },
  ],
};

// ─── Morning Brief Messages ───
export const MORNING_BRIEF: Message[] = [
  {
    id: 'msg_001',
    type: 'radar',
    content: 'Good morning. 4 accounts need attention today.',
    timestamp: '8:00 AM',
    components: [],
  },
  {
    id: 'msg_002',
    type: 'radar',
    content: '**Acme Corp** · Proposal · 8 days silent 🔴\nJane asked April 9 about discovery-phase pricing [msg_142]. Still open.\n\nOpportunity shape: real migration work, but sell paid discovery first so finance and delivery align on scope.',
    timestamp: '8:00 AM',
    components: [
      {
        type: 'draft_card',
        data: {
          id: 'draft_001',
          subject: 'Re: Acme — pricing clarification',
          body: 'Hi Jane — wanted to circle back on your question about whether proposal pricing includes discovery. Short answer: yes, fully bundled. Happy to jump on a 15-min call this week to walk through the line items if useful.\n\nBest,\n[Your Name]',
          reasoning: 'References Jane\'s April 9 question about discovery-phase pricing [msg_142]. Voice matched to your past short-form replies (samples #3, #7).',
          citations: [
            cite('msg_142', 'Does your pricing include the discovery phase?', 'message'),
            cite('call_018', 'Budget confirmed $120k'),
          ],
          confidence: 0.84,
          account: 'Acme Corp',
        },
      },
    ],
  },
  {
    id: 'msg_003',
    type: 'radar',
    content: '**Zenith Corp** · Negotiation · 3 days silent 🟡\nThey sent revised MSA terms April 14 [msg_201]. You haven\'t replied.\n\nThis one is execution-ready: keep it moving and avoid adding another discovery step.',
    timestamp: '8:00 AM',
    components: [
      {
        type: 'draft_card',
        data: {
          id: 'draft_002',
          subject: 'Re: Zenith — MSA review',
          body: 'Hi Sarah — thanks for sending the revised terms over. I\'ve flagged a couple of items for our legal team and expect to have comments back by Thursday. Want to make sure we keep this moving.\n\nTalk soon,\n[Your Name]',
          reasoning: 'References MSA terms from msg_201. Tone matches sample #5 (direct, forward-looking).',
          citations: [
            cite('msg_201', 'Attached revised MSA terms per our discussion', 'message'),
          ],
          confidence: 0.79,
          account: 'Zenith Corp',
        },
      },
    ],
  },
  {
    id: 'msg_004',
    type: 'radar',
    content: '**Crestline Digital** · Lead · 12 days silent 🔴\nMike replied April 5 asking for a call. No follow-up sent. At risk of going cold.\n\nNo real opportunity shape yet. The next sale is the meeting itself.',
    timestamp: '8:00 AM',
    components: [
      {
        type: 'draft_card',
        data: {
          id: 'draft_003',
          subject: 'Re: Crestline — let\'s find a time',
          body: 'Hey Mike — sorry for the delay getting back. Would love to find 30 min this week or next to walk through what we\'re doing. I\'m open Tuesday afternoon or Thursday morning — do either work?\n\nBest,\n[Your Name]',
          reasoning: 'References Mike\'s interest from email_133. 12 days is past Lead SLA (7) and close to cold threshold. Priority is to recover the conversation and frame the actual problem.',
          citations: [
            cite('email_133', 'Looks interesting, would love to chat more about this', 'message'),
          ],
          confidence: 0.88,
          account: 'Crestline Digital',
        },
      },
    ],
  },
  {
    id: 'msg_005',
    type: 'radar',
    content: '**Northwind Solutions** · Qualified · 9 days silent 🟡\nLisa requested a SaaS-specific ROI case study [email_140]. Still pending.\n\nThis opportunity is real, but proof-gated. Sell the ROI working session after you send the material.',
    timestamp: '8:00 AM',
    components: [
      {
        type: 'draft_card',
        data: {
          id: 'draft_004',
          subject: 'Re: Northwind — ROI case study',
          body: 'Hi Lisa — circling back with the ROI analysis you asked about. I\'ve attached a case study from a SaaS client with a similar profile (500-person engineering org, platform migration). Happy to walk through the numbers if any of the assumptions don\'t match your setup.\n\nBest,\n[Your Name]',
          reasoning: 'References Lisa\'s April 8 request [email_140]. Robert (CTO) was in prior call — CC might be appropriate but left for human judgment.',
          citations: [
            cite('email_140', 'Do you have an ROI case study for a SaaS company our size?', 'message'),
          ],
          confidence: 0.82,
          account: 'Northwind Solutions',
        },
      },
    ],
  },
];

// ─── Demo Conversation Scenarios ───
export interface ConversationScenario {
  id: string;
  label: string;
  description: string;
  messages: Message[];
}

export const SCENARIOS: ConversationScenario[] = [
  {
    id: 'return_review',
    label: 'Return Review',
    description: '"what changed since last session?"',
    messages: [
      {
        id: 'rr_001',
        type: 'radar',
        content: 'Welcome back. Since Tuesday 5:42 PM, I observed 13 new evidence items across 5 accounts.\n\nI’ve separated raw observations from suggested meaning below. Nothing high-impact has been promoted into canonical truth without review.',
        timestamp: '8:58 AM',
        components: [
          { type: 'review_summary_card', data: RETURN_REVIEW },
        ],
      },
      {
        id: 'rr_002',
        type: 'radar',
        content: '6 high- or medium-impact updates need review. 3 low-risk factual updates are safe to batch if the evidence looks right.',
        timestamp: '8:58 AM',
        components: [
          { type: 'approval_queue_card', data: RETURN_REVIEW },
        ],
      },
      {
        id: 'rr_003',
        type: 'radar',
        content: 'Starting with the changes that most affect account truth and selling posture:',
        timestamp: '8:59 AM',
        components: [
          { type: 'suggested_update_card', data: RETURN_REVIEW.suggestions[0] },
          { type: 'suggested_update_card', data: RETURN_REVIEW.suggestions[1] },
          { type: 'suggested_update_card', data: RETURN_REVIEW.suggestions[2] },
          { type: 'suggested_update_card', data: RETURN_REVIEW.suggestions[7] },
          { type: 'suggested_update_card', data: RETURN_REVIEW.suggestions[8] },
        ],
      },
      {
        id: 'rr_004',
        type: 'radar',
        content: 'One outbound draft is ready to act on now. Sending it is irreversible, so it still goes through an explicit confirm step.',
        timestamp: '9:00 AM',
        components: [
          {
            type: 'draft_card',
            data: {
              id: 'draft_006',
              subject: 'Re: Zenith — MSA review',
              body: 'Hi Sarah — thanks for sending the revised terms over. I\'ve flagged a couple of items for our legal team and expect to have comments back by Thursday. Want to make sure we keep this moving.\n\nTalk soon,\n[Your Name]',
              reasoning: 'This draft is based on the observed MSA update [msg_201]. It is ready to send, but still requires your explicit confirmation because outbound email is irreversible.',
              citations: [
                cite('msg_201', 'Attached revised MSA terms per our discussion', 'message'),
              ],
              confidence: 0.79,
              account: 'Zenith Corp',
            },
          },
        ],
      },
    ],
  },
  {
    id: 'morning_brief',
    label: 'Morning Brief',
    description: 'Daily priority accounts + pre-drafted nudges',
    messages: MORNING_BRIEF,
  },
  {
    id: 'opportunity_shape',
    label: 'Opportunity Shape',
    description: '"what should we sell acme first?"',
    messages: [
      {
        id: 'os_001',
        type: 'user',
        content: 'what should we sell acme first?',
        timestamp: '10:02 AM',
      },
      {
        id: 'os_002',
        type: 'radar',
        content: 'For Acme, I would not lead with a full implementation pitch yet. The live buying signal is real, but the highest-leverage move is a paid migration discovery package that answers the pricing confusion and gives delivery a clean scope.',
        timestamp: '10:02 AM',
        components: [
          { type: 'opportunity_card', data: ACCOUNTS[0] },
          { type: 'handoff_card', data: ACCOUNTS[0] },
        ],
      },
    ],
  },
  {
    id: 'ad_hoc_query',
    label: 'Budget Query',
    description: '"which accounts mentioned budget this quarter"',
    messages: [
      {
        id: 'aq_001',
        type: 'user',
        content: 'which accounts mentioned budget this quarter',
        timestamp: '10:24 AM',
      },
      {
        id: 'aq_002',
        type: 'radar',
        content: '6 accounts had budget conversations or budget pressure this quarter. Here are the three most actionable:',
        timestamp: '10:24 AM',
        components: [
          {
            type: 'account_table',
            data: [
              ACCOUNTS[0],
              ACCOUNTS[1],
              ACCOUNTS[3],
            ],
          },
        ],
      },
      {
        id: 'aq_003',
        type: 'radar',
        content: 'Acme needs commercial cleanup, Zenith is ready to close, and Fieldstone needs a pilot package before its budget window shuts. Want the lower-signal accounts too?',
        timestamp: '10:24 AM',
      },
    ],
  },
  {
    id: 'call_log',
    label: 'Call Log',
    description: '"just got off call with sarah at harper"',
    messages: [
      {
        id: 'cl_001',
        type: 'user',
        content: 'just got off call with sarah at harper, she wants to start in may',
        timestamp: '2:15 PM',
      },
      {
        id: 'cl_002',
        type: 'radar',
        content: 'Logging:\n— `call_logged` event on Harper Industries\n— Readiness updated: timing signal strengthened, but budget and scope still unresolved\n— `last_contact_at` updated, staleness clock reset\n— Best next sale: scoped ops diagnostic, not full rollout\n\nWant me to draft a recap email to Sarah summarizing what you discussed?',
        timestamp: '2:15 PM',
        components: [
          { type: 'account_card', data: ACCOUNTS[2] },
          { type: 'opportunity_card', data: ACCOUNTS[2] },
        ],
      },
      {
        id: 'cl_003',
        type: 'user',
        content: 'yeah, mention we\'ll send the SOW by friday',
        timestamp: '2:16 PM',
      },
      {
        id: 'cl_004',
        type: 'radar',
        content: '',
        timestamp: '2:16 PM',
        components: [
          {
            type: 'draft_card',
            data: {
              id: 'draft_005',
              subject: 'Re: Harper — recap from today\'s call',
              body: 'Hi Sarah — great speaking today. Quick recap:\n\n• You\'re targeting a May start for the ops automation rollout\n• We\'ll have the SOW to you by this Friday\n• Next step: your team reviews scope, we schedule a kickoff planning call\n\nLet me know if I missed anything.\n\nBest,\n[Your Name]',
              reasoning: 'Recap based on user\'s verbal log [call_0419]. SOW-by-Friday commitment is user-stated, logged. Voice matched to sample #2 (concise recap style).',
              citations: [
                cite('call_0419', 'Sarah wants to start in May'),
              ],
              confidence: 0.91,
              account: 'Harper Industries',
            },
          },
        ],
      },
    ],
  },
  {
    id: 'correction',
    label: 'Correction',
    description: '"acme isn\'t in proposal, we never sent one"',
    messages: [
      {
        id: 'cor_001',
        type: 'user',
        content: 'acme isn\'t in proposal, we never sent one',
        timestamp: '3:40 PM',
      },
      {
        id: 'cor_002',
        type: 'radar',
        content: 'My mistake. I classified Proposal because Jane wrote "looking forward to the proposal" on April 2 [msg_128] — that\'s forward-looking, not received.\n\n— Event logged: `stage_corrected` (Proposal → Discovery) by human, April 17\n— Fact store: Discovery now current; Proposal kept as superseded\n— Opportunity shape downgraded from "closeable proposal" to "discovery still needs packaging"\n— Noted the pattern "forward-looking language ≠ stage achieved" — flagged for Dream cycle to review against other accounts\n\nWant me to scan for similar false-positives across your accounts?',
        timestamp: '3:40 PM',
      },
    ],
  },
  {
    id: 'deep_dive',
    label: 'Account Deep-Dive',
    description: '"tell me about acme"',
    messages: [
      {
        id: 'dd_001',
        type: 'user',
        content: 'tell me about acme',
        timestamp: '11:05 AM',
      },
      {
        id: 'dd_002',
        type: 'radar',
        content: 'Here\'s the current account view plus the opportunity shape I would hand to a consultant.',
        timestamp: '11:05 AM',
        components: [
          { type: 'account_card', data: ACCOUNTS[0] },
          { type: 'opportunity_card', data: ACCOUNTS[0] },
          { type: 'handoff_card', data: ACCOUNTS[0] },
          { type: 'timeline', data: ACCOUNTS[0].timeline },
        ],
      },
    ],
  },
  {
    id: 'who_gone_dark',
    label: 'Stale Accounts',
    description: '"who\'s gone dark?"',
    messages: [
      {
        id: 'wgd_001',
        type: 'user',
        content: 'who\'s gone dark?',
        timestamp: '9:30 AM',
      },
      {
        id: 'wgd_002',
        type: 'radar',
        content: '3 accounts are past their stage SLA. I’ve included the opportunity shape so you can separate real deals from light interest:',
        timestamp: '9:30 AM',
        components: [
          {
            type: 'account_table',
            data: [
              ACCOUNTS[5],
              ACCOUNTS[6],
              ACCOUNTS[0],
            ],
          },
        ],
      },
      {
        id: 'wgd_003',
        type: 'radar',
        content: 'Acme is the highest-value stale account. Crestline needs recovery into a first meeting, while Northwind needs proof to keep moving.',
        timestamp: '9:30 AM',
      },
    ],
  },
];

// ─── Audit Events ───
export const AUDIT_EVENTS: AuditEvent[] = [
  { id: 'evt_001', timestamp: '2026-04-17 08:57', eventType: 'review_queue_compiled', actor: 'reviewer', detail: 'Built return-review queue from 13 observed updates across 5 accounts', confidence: undefined },
  { id: 'evt_002', timestamp: '2026-04-17 08:56', eventType: 'suggested_update_created', actor: 'reviewer', detail: 'Harper Industries: stage change held pending human approval', accountName: 'Harper Industries', confidence: 0.78 },
  { id: 'evt_003', timestamp: '2026-04-17 08:55', eventType: 'suggested_update_created', actor: 'reviewer', detail: 'Acme Corp: problem framing update held pending review', accountName: 'Acme Corp', confidence: 0.89 },
  { id: 'evt_004', timestamp: '2026-04-17 08:54', eventType: 'conflict_detected', actor: 'reviewer', detail: 'Acme Corp: classifier and human correction disagree on stage', accountName: 'Acme Corp', confidence: 0.93 },
  { id: 'evt_005', timestamp: '2026-04-17 08:54', eventType: 'ambiguous_match_flagged', actor: 'matcher', detail: 'Crestline inbound held outside canonical memory pending entity confirmation', accountName: 'Crestline Digital', confidence: 0.71 },
  { id: 'evt_006', timestamp: '2026-04-17 08:53', eventType: 'readiness_assessed', actor: 'shaper', detail: 'Northwind Solutions: proof-gated, not handoff-ready until ROI case lands', accountName: 'Northwind Solutions', confidence: 0.83 },
  { id: 'evt_007', timestamp: '2026-04-17 08:52', eventType: 'engagement_recommended', actor: 'shaper', detail: 'Northwind Solutions: suggested ROI workshop as first engagement', accountName: 'Northwind Solutions', confidence: 0.81 },
  { id: 'evt_008', timestamp: '2026-04-17 08:51', eventType: 'handoff_brief_generated', actor: 'handoff', detail: 'Prepared refreshed handoff brief for Zenith Corp, held pending approval', accountName: 'Zenith Corp', confidence: 0.85 },
  { id: 'evt_009', timestamp: '2026-04-17 08:50', eventType: 'draft_generated', actor: 'drafter', detail: 'Prepared Zenith Corp MSA response draft and marked send as requiring confirmation', accountName: 'Zenith Corp', confidence: 0.79 },
  { id: 'evt_010', timestamp: '2026-04-17 08:00', eventType: 'morning_brief', actor: 'scheduler', detail: 'Generated morning brief with 4 priority accounts', confidence: undefined },
  { id: 'evt_011', timestamp: '2026-04-17 07:48', eventType: 'opportunity_shaped', actor: 'shaper', detail: 'Acme Corp: recommended paid migration discovery as first sell', accountName: 'Acme Corp', confidence: 0.89 },
  { id: 'evt_012', timestamp: '2026-04-17 07:46', eventType: 'constraint_logged', actor: 'shaper', detail: 'Zenith Corp: MSA response lag marked critical commercial blocker', accountName: 'Zenith Corp', confidence: 0.95 },
  { id: 'evt_013', timestamp: '2026-04-17 07:44', eventType: 'staleness_computed', actor: 'scheduler', detail: 'Updated status flags: 2 cold, 2 warm, 2 active, 1 won', confidence: undefined },
  { id: 'evt_014', timestamp: '2026-04-17 03:30', eventType: 'compiled_truth_rewritten', actor: 'dream', detail: 'Rewritten: Acme Corp (4 new timeline entries)', accountName: 'Acme Corp', confidence: undefined },
  { id: 'evt_015', timestamp: '2026-04-17 03:15', eventType: 'citation_audit', actor: 'dream', detail: '0 orphan claims found across 7 account pages', confidence: undefined },
  { id: 'evt_016', timestamp: '2026-04-17 02:30', eventType: 'reembed', actor: 'dream', detail: 'Re-embedded 12 modified pages/messages', confidence: undefined },
  { id: 'evt_017', timestamp: '2026-04-16 14:20', eventType: 'call_logged', actor: 'human', detail: 'Logged call with Sarah Mills at Harper Industries', accountName: 'Harper Industries', confidence: undefined },
  { id: 'evt_018', timestamp: '2026-04-16 09:15', eventType: 'email_received', actor: 'watcher', detail: 'New email from Sarah Mills (Harper Industries)', accountName: 'Harper Industries', confidence: undefined },
  { id: 'evt_019', timestamp: '2026-04-15 16:30', eventType: 'stage_corrected', actor: 'human', detail: 'Acme Corp: Proposal → Discovery (human correction)', accountName: 'Acme Corp', confidence: undefined },
  { id: 'evt_020', timestamp: '2026-04-14 10:32', eventType: 'commitment_extracted', actor: 'enricher', detail: 'Extracted: "MSA terms sent for review" from msg_201', accountName: 'Zenith Corp', confidence: 0.91 },
];
