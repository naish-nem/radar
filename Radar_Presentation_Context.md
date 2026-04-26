# Radar: Presentation Source Context

This document is slide-ready source material for presenting Radar as a product concept: problem, user, workflow, inputs, outputs, architecture, scope, and validation.

---

## 1. Product One-Liner

Radar is an AI-native relationship operating system that turns fragmented customer context into trusted next actions.

---

## 2. Problem and User

### Primary User

- Business development, partnerships, founder-led sales, or strategic account owner
- Manages 30-80 live relationships concurrently
- Lives in email and meetings
- Uses a CRM or notes system, but the source of truth still drifts into memory

### Real Problem

The problem is not "we need another CRM." The real problem is context fragmentation plus the data-entry tax.

- Conversations live in email threads.
- Notes live in documents, call recordings, or memory.
- Follow-ups depend on remembering what happened.
- CRM fields go stale because updating them is overhead.
- Account truth becomes scattered, outdated, and hard to trust.

### Product Thesis

Radar should absorb overhead work so the relationship owner can spend more time on judgment, relationship building, and opportunity shaping.

---

## 3. Inputs and Outputs

### Inputs

- Tracked email threads
- Meeting notes and call transcripts
- Account seed list
- Stage taxonomy
- Voice samples for drafting
- Human notes and corrections
- Approval, edit, and rejection events

### Outputs

- Conversational answers
- Inline account cards, tables, draft cards, and confirmations
- Compiled Truth account profiles
- Append-only account Timelines
- Morning Brief with priority accounts
- Friday Self-Report with accuracy and recovery metrics
- Human-approved outbound drafts
- Audit log of system actions

---

## 4. Architecture

### Thin Harness, Fat Skills, Big Brain

1. **Radar Harness**  
   The single conversational surface. It routes user intent, loads context, calls the right skill, and renders the response.

2. **Brain**  
   Durable memory composed of an immutable Event Ledger, structured Fact Store, account markdown pages, and hybrid search.

3. **Skills**  
   Specialized routines loaded as needed:
   - Watcher: ingest
   - Enricher: extract commitments and open questions
   - Classifier: infer stage and readiness
   - Drafter: prepare grounded follow-ups
   - Digger: answer ad-hoc questions
   - Scheduler: compute staleness
   - Dream: consolidate memory overnight

---

## 5. Workflow

Every interaction follows the same loop:

1. **Detect:** A user message, scheduled trigger, or new relationship signal arrives.
2. **Read:** Radar loads relevant account truth and supporting evidence.
3. **Reason:** The right skill proposes an answer, update, draft, or next action.
4. **Render:** Radar replies in chat and renders UI when useful.
5. **Write:** Decisions, approvals, rejections, and corrections are logged.
6. **Sync:** Overnight consolidation refreshes Compiled Truth, searches, and briefs.

---

## 6. Automation Boundary

### Fully Automated

- ingesting tracked relationship signals
- extracting commitments and open questions
- updating timelines
- calculating staleness
- preparing draft suggestions
- refreshing low-risk account summaries

### Human-Reviewed

- outbound emails
- irreversible account states
- ambiguous account matching
- major stage changes
- strategic opportunity framing
- delivery or consultant handoffs

The rule is simple: automate overhead, preserve judgment.

---

## 7. V1 Scope

### In V1

- Single-user relationship owner workflow
- One tracked email source
- Account seed import and stage taxonomy
- Brain memory architecture
- Seven core skills
- Assistant-first UI with inline cards
- Morning Brief and Friday Self-Report
- Human-approved outbound draft flow
- Audit log and Brain Browser

### Out of V1

- Multi-user collaboration
- Automatic sending
- Revenue forecasting
- Broad web enrichment
- Slack, calendar, and call-recorder integrations
- Complex CRM migration tooling

---

## 8. Validation

Primary metric: average days to re-engage a stale account.

Radar succeeds if stale accounts are detected earlier, reviewed faster, and followed up with higher confidence. Secondary signals include draft acceptance rate, correction rate, citation coverage, and user trust in suggested updates.
