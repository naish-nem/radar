# Opportunity Shaper

## Purpose
Turn messy account evidence into a grounded opportunity shape that answers:
- what business problem the customer is solving
- whether the opportunity is real or vague
- how ready the customer is to execute
- what constraints could block delivery
- what the team should sell first

## Inputs
- account timeline
- compiled truth
- human corrections
- open threads
- cited message and call evidence

## Output contract
Produce a structured object with:
- `businessProblem.summary`
- `businessProblem.pains[]`
- `businessProblem.desiredOutcome`
- `businessProblem.whyNow`
- `qualification.label`
- `qualification.verdict`
- `qualification.indicators[]`
- `readiness.label`
- `readiness.summary`
- `readiness.gaps[]`
- `readiness.nextMilestone`
- `constraints[]`
- `recommendedEngagement.label`
- `recommendedEngagement.firstSell`
- `recommendedEngagement.why`
- `recommendedEngagement.nextMove`

## Rules
- Every claim needs a citation.
- Human corrections override model inference.
- Do not invent budget, urgency, or stakeholder certainty.
- Prefer explicit “not enough evidence” over optimistic scoring.
- Recommend the smallest credible first engagement, not the biggest possible sale.
