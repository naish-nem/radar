# Radar

Radar is an AI-native relationship operating system for business development, partnerships, and customer-facing teams that manage too many live relationships for memory and manual CRM hygiene to hold up.

The product is built around one idea: the assistant is the primary surface, and the dashboard is only a rendered view when it helps. Radar reads relationship context, keeps account truth current, flags stale opportunities, drafts follow-ups, and shows every important claim with provenance.

## Product Thesis

Traditional CRMs ask the user to keep the system current. Radar flips that model:

- Relationship signals come in from email, notes, calls, and human updates.
- Radar turns those signals into account truth, open questions, next actions, and drafts.
- The user stays in control of important decisions, especially external communication.
- Every claim is tied to evidence, so the system can be trusted and corrected.

Radar is not trying to be a bigger pipeline database. It is a workflow layer for answering: what changed, what matters, and what should I do next?

## Repository Map

1. [Radar_Concept_Overview.md](./Radar_Concept_Overview.md)  
   Concise product overview covering the user, problem, workflow, inputs, outputs, and V1 scope.

2. [radar_spec.md](./radar_spec.md)  
   Build-ready product and technical specification: assistant surface, memory architecture, event ledger, skills, guardrails, and acceptance tests.

3. [Radar_Operator_Playbook_and_System_Logic.md](./Radar_Operator_Playbook_and_System_Logic.md)  
   Operator-facing system logic: how Radar behaves day to day, where automation stops, and how review flows work.

4. [Radar_Product_Principles.md](./Radar_Product_Principles.md)  
   The product rationale behind Radar: assistant-first design, provenance, human approval, and the automation boundary.

5. [Radar_Presentation_Context.md](./Radar_Presentation_Context.md)  
   Slide-ready source material for explaining the product narrative and architecture.

6. [prototype/](./prototype/)  
   Interactive React prototype demonstrating Radar's assistant-first UI, inline cards, review queue, account brain, and audit trail.

## Prototype

```bash
cd prototype
npm install
npm run dev
```

The prototype is intentionally seeded with mock account data. It demonstrates the product experience, not a live CRM integration.

## Core Product Principles

- **Assistant-first:** conversation is the default product surface; tables, cards, and forms render only when useful.
- **Provenance by default:** no source, no claim. Account truth must point back to messages, notes, or human corrections.
- **Human approval for external action:** Radar can draft and recommend, but sending email and irreversible state changes require explicit approval.
- **Memory that compounds:** raw events remain immutable; account pages are rewritten summaries derived from the ledger.
- **Workflow over storage:** the goal is not cleaner records. The goal is faster, better relationship action.

## V1 Scope

Radar V1 focuses on a single relationship owner:

- Ingest tracked email threads and manual notes.
- Maintain account pages with Compiled Truth and Timeline sections.
- Identify stale accounts based on stage-specific SLAs.
- Generate grounded follow-up drafts.
- Surface a daily priority brief and review queue.
- Provide a read-only audit trail and brain browser.

Out of scope for V1: multi-user permissions, revenue forecasting, autonomous sending, broad web enrichment, and generic pipeline analytics.
