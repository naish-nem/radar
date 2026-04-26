# Radar: Concept Overview

Radar is an AI-native CRM and relationship operating system for people who manage high-context business relationships: business development leads, partnership owners, founder-led sales teams, and strategic account operators.

The product is designed around a simple shift: instead of asking humans to maintain a CRM, Radar continuously assembles relationship context and turns it into trusted next actions.

---

## 1. Core Problem and User

**Primary user:** A relationship owner managing 30-80 active accounts or opportunities.

**Current workflow:** They live in email, keep partial notes in documents or Notion, and reconstruct context from memory before each follow-up.

**Actual problem:** The issue is not a missing database. It is context fragmentation plus the data-entry tax. Traditional CRMs ask users to log calls, update stages, tag deals, and remember follow-ups. That work slips, the CRM goes stale, and the real state of the relationship remains scattered across inboxes, notes, calls, and one person's head.

**Why it matters:** Relationship work is high-leverage when the user is making judgment calls, shaping opportunities, and talking to customers. It becomes low-leverage when the user spends hours reconstructing what happened.

Radar exists to absorb the overhead while keeping the human in control of judgment.

---

## 2. Inputs and Outputs

Radar treats scattered relationship signals as inputs and actionable workflow outcomes as outputs.

**Inputs**

- Inbound and outbound email threads from tracked relationship labels
- Call transcripts and meeting notes
- Manual conversational updates from the user
- Human corrections to AI assumptions
- Account seed lists and stage taxonomy
- Voice samples for draft style matching

**Outputs**

- A continuously updated Compiled Truth profile for every account
- An append-only Timeline of events and evidence
- A daily priority brief showing stale accounts and recommended actions
- Suggested update cards for important account changes
- Follow-up drafts that require explicit human approval
- Answers to ad-hoc questions across the account brain
- Audit logs showing what Radar inferred, drafted, changed, or abstained from

---

## 3. Product Workflow

Radar operates as an assistant-first system. The user can ask questions in natural language, and Radar renders compact UI only when it makes the answer easier to act on.

1. **Ingest:** Radar reads tracked relationship signals from email, notes, calls, and manual updates.
2. **Understand:** It extracts commitments, open questions, constraints, sentiment, and likely stage changes.
3. **Ground:** Every claim is tied to source evidence. If evidence is missing, Radar abstains.
4. **Prioritize:** A nightly consolidation pass computes staleness and prepares the next day's priority list.
5. **Review:** High-impact changes appear as suggested updates, not silent mutations.
6. **Act:** Radar drafts follow-ups and handoff briefs, but external communication requires a human click.
7. **Learn:** Corrections become first-class events in the ledger and override model inference.

---

## 4. Automation Boundary

**Radar can automate**

- Email and note ingestion
- Timeline updates
- Commitment and open-question extraction
- Draft preparation
- Staleness scoring
- Low-risk account-summary refreshes

**Radar must ask for approval before**

- Sending outbound emails
- Confirming major stage changes
- Resolving ambiguous account matches
- Marking deals closed, lost, or archived
- Changing strategic opportunity framing
- Creating consultant or delivery handoff summaries

This boundary is the trust model: automate overhead, preserve human judgment.

---

## 5. V1 Scope

**Included in V1**

- Single-user relationship owner workflow
- Tracked email ingestion
- Brain architecture: Event Ledger, Fact Store, Account Pages, hybrid search
- Core skills: Watcher, Enricher, Classifier, Drafter, Digger, Scheduler, Dream
- Assistant-first UI with inline cards, tables, drafts, and confirmations
- Morning Brief and Friday Self-Report
- Human-approved outbound email flow
- Read-only Brain Browser and Audit Log

**Intentionally out of scope**

- Multi-user team permissions
- Automatic email sending
- Broad external web enrichment
- Revenue forecasting and pipeline value math
- Generic dashboard-first CRM workflows

**Primary validation metric**

Average days to re-engage a stale account. V1 should materially reduce the time between "this relationship needs attention" and "the right follow-up went out."
