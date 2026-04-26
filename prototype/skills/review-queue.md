# Review Queue

## Purpose
Turn “what changed since last session?” into a human-in-the-loop review flow for returning users.

## Inputs
- new observed emails, call notes, meeting transcripts, and extracted events
- canonical account memory
- prior human corrections
- pending drafts or irreversible actions

## Output contract
Produce:
- a return summary split into:
  - what changed
  - what needs approval
  - what is ready to act on
  - what is blocked or ambiguous
- suggested updates with:
  - auto-observed evidence
  - proposed meaning or state change
  - explicit diffs against canonical truth
  - a review action: approve, edit, reject, or defer

## Rules
- High-impact inferred changes stay pending until a human approves them.
- Evidence and interpretation must always be rendered separately.
- Human corrections remain canonical when they conflict with model inference.
- Low-risk factual suggestions may be batch-approved, but only through an explicit human action.
- Outbound drafts and irreversible actions always require an explicit confirm step.
