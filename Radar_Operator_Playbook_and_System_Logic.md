# Radar: Operator Playbook and System Logic

This playbook explains how Radar behaves as a relationship operating system: what it automates, what it asks a human to review, and how account truth stays grounded over time.

---

## 1. Product Philosophy

Radar starts from a product stance: relationship owners do not need more fields to maintain. They need a system that continuously turns scattered context into trusted decisions and next actions.

The design choices follow from that:

1. **Reframe the job:** Move from dashboard-first CRM to assistant-first relationship work.
2. **Treat context as input:** Email, calls, notes, corrections, and account metadata feed the system.
3. **Make actions the output:** Drafts, suggested updates, briefs, handoffs, and answers matter more than tidy records.
4. **Require provenance:** Important claims must cite source evidence.
5. **Keep humans in control:** Radar can recommend and prepare, but high-impact changes require review.

---

## 2. System Logic and Architecture

Radar uses a thin harness, fat skills, and durable memory.

```mermaid
flowchart TD
    User([Relationship Owner]) -- Single Conversation --> Harness

    subgraph Harness [Radar Harness]
        direction TB
        Orchestrator[Routing and Context Loader]
    end

    Harness -- Routes tasks to --> Skills
    Harness -- Queries truth and logs events --> Brain

    subgraph Skills [Skills / Specialized Routines]
        direction LR
        Watcher[Watcher: Ingest]
        Enricher[Enricher: Extract]
        Classifier[Classifier: Stage Logic]
        Drafter[Drafter: Emails]
        Digger[Digger: Search]
        Scheduler[Scheduler: Staleness]
        Dream[Dream: Consolidation]
    end

    subgraph Brain [Memory Layer]
        direction TB
        Ledger[(Immutable Event Ledger)]
        Facts[(Fact Store)]
        Pages[Account Pages: Compiled Truth + Timeline]
        Search[(Hybrid Search)]
    end
```

### The Brain-Agent Loop

Every interaction follows the same loop:

1. **Detect:** A new signal arrives or the user asks a question.
2. **Read:** Radar loads relevant account truth and source evidence.
3. **Reason:** The relevant skill proposes an answer, update, draft, or next action.
4. **Render:** Radar responds conversationally and shows inline UI when useful.
5. **Write:** Events, corrections, and approvals are appended to the ledger.
6. **Sync:** The Dream cycle refreshes account pages and staleness state.

Events are immutable. Account pages are derived summaries. Human corrections override model inference.

---

## 3. Daily Operator Workflow

### Morning Brief

Radar starts the day by surfacing the few accounts that need attention most. It shows why each account is stale, what evidence supports that view, and what action is ready.

Typical outputs:

- "3 accounts need attention"
- "2 drafts are ready for approval"
- "1 account has a blocked open question"
- "1 suggested stage change needs review"

### Review Queue

Radar separates low-risk updates from judgment-heavy updates.

- Low-risk: timeline entries, extracted open questions, draft suggestions
- Review required: stage changes, opportunity framing, ambiguous account matches, irreversible actions

The operator can accept, edit, reject, or ask Radar to explain the evidence behind any suggestion.

### Conversational Updates

The user can tell Radar what happened:

> "Just got off a call with Harper. Sarah wants to start in May, but procurement needs a security packet first."

Radar should:

- attach the update to the right account
- extract the commitment and blocker
- propose any stage or readiness change
- draft a recap if useful
- log the human note as source truth

### Corrections

If the user says:

> "No, Acme is not in Proposal yet."

Radar records a correction event, updates the current fact, preserves the old model inference as superseded, and avoids repeating the mistake without evidence.

---

## 4. Automation Boundary

Radar is allowed to remove overhead. It is not allowed to quietly take consequential action.

**Automated**

- ingesting tracked relationship signals
- extracting commitments and open questions
- refreshing account timelines
- computing staleness
- preparing drafts
- surfacing low-risk summary changes

**Human-reviewed**

- outbound emails
- major stage movement
- account archival or closed/lost changes
- ambiguous matching
- conflict resolution
- consultant or delivery handoff summaries
- strategic opportunity recommendations

The product should feel proactive without feeling autonomous in places where trust is fragile.

---

## 5. V1 Capabilities

Version One focuses on eliminating daily relationship overhead for one operator.

1. **Assistant Interface:** Chat-first workflow with inline account cards, tables, draft cards, and confirmation dialogs.
2. **Brain:** Event ledger, fact store, account markdown pages, and hybrid search.
3. **Skills:** Watcher, Enricher, Classifier, Drafter, Digger, Scheduler, and Dream.
4. **Review System:** Suggested updates are grouped by risk and actionability.
5. **Morning Brief:** Priority accounts and ready-to-review drafts.
6. **Friday Self-Report:** Accuracy, acceptance, re-engagement, and correction trends.
7. **Audit Log:** A readable record of what the system inferred, changed, drafted, or abstained from.

V1 succeeds if it reduces the user's time spent reconstructing context and meaningfully shortens the time to re-engage stale accounts.
