# Radar: Product Principles

Radar is designed as a product for relationship work, not as a conventional CRM with AI features attached. These principles define the product behavior and the judgment behind the V1 scope.

---

## 1. Start With the Real Workflow

The user is not blocked because they lack a place to store account records. They are blocked because relationship context is scattered and constantly changing.

The real workflow looks like this:

- a prospect replies in an old thread
- a call changes the opportunity shape
- a stakeholder asks for proof or pricing
- a follow-up silently becomes overdue
- a human remembers something the system does not

Radar is built for that reality. It treats emails, notes, calls, and corrections as signals that should become usable account understanding.

---

## 2. Make the Assistant the Product

Most CRMs start with records, dashboards, filters, and fields. Radar starts with conversation.

The user should be able to ask:

- "Who has gone dark?"
- "What changed since yesterday?"
- "What should I do first?"
- "What did Northwind ask for?"
- "Draft the follow-up, but keep it short."

When a table, card, draft, or confirmation helps, Radar renders it inline. The UI appears as a response to the job, not as a permanent maze of screens.

---

## 3. Treat Inputs as Context and Outputs as Action

Radar's job is not to organize information for its own sake. Its job is to turn context into action.

Inputs:

- emails
- meeting notes
- transcripts
- human notes
- corrections
- account metadata
- past approvals and rejections

Outputs:

- account truth
- open questions
- stale-account alerts
- suggested updates
- grounded drafts
- handoff briefs
- next steps
- audit records

The product should always answer: what can the user do now that they could not do before?

---

## 4. Trust Is a Product Feature

As Radar becomes more proactive, trust becomes more important than speed.

The system should never quietly invent or mutate account truth. Important claims need evidence. High-impact changes need review. External actions need explicit approval.

Core trust rules:

- No source, no claim.
- Human corrections override model inference.
- Events are append-only.
- Outbound emails require a human click.
- Ambiguity is surfaced instead of hidden.
- The user can inspect the account brain and audit log.

The goal is not to make the AI seem confident. The goal is to make the product operationally reliable.

---

## 5. Automate Overhead, Preserve Judgment

Radar should automate the work users dislike and preserve the work where human judgment matters.

Good automation candidates:

- ingestion
- extraction
- timeline updates
- staleness scoring
- draft preparation
- low-risk summary refreshes

Human-reviewed work:

- stage changes
- opportunity framing
- conflict resolution
- ambiguous matching
- external communication
- irreversible account states

This boundary makes the product feel useful without becoming reckless.

---

## 6. Build Memory That Compounds

Radar should get more useful as it observes more relationship history.

That requires a memory system with multiple layers:

- raw events as immutable ground truth
- structured facts with confidence and source references
- account pages with Compiled Truth and Timeline sections
- search that supports both semantic and exact retrieval
- nightly consolidation to refresh summaries and catch drift

The system should be correctable, inspectable, and durable.

---

## 7. Keep V1 Narrow

Radar V1 is intentionally small.

It focuses on one relationship owner, one tracked relationship source, and one high-value loop: detect stale accounts, explain why they matter, draft the right follow-up, and learn from the user's review.

Features that do not improve that loop belong later.

The product should prove one behavior change first: users spend less time reconstructing context and more time taking the right relationship action.
