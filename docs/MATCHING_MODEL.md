# Help Nearby matching model

The matching model is an explainable decision aid for coordinators. It narrows the eligible pool and shows why a volunteer may fit. It does not approve volunteers, contact participants, or guarantee fulfilment.

## 1. Hard eligibility filters

A request is excluded when it involves an emergency, cash handling, banking, passwords, medication, medical care, transport, heavy lifting, personal care, entering a private home, or another task outside the pilot boundaries.

A volunteer can only be considered when their review status is approved, they are 18 or older, active in the pilot, and have opted into the relevant task and help format.

## 2. Matching signals

All five signals should make sense:

1. Safety: the request is inside the pilot boundaries and has a workable safety plan.
2. Task fit: the volunteer opted into the task type and has suitable experience where needed.
3. Time fit: the task fits the volunteer's 10, 20, 30, or 60-minute window.
4. Format: call, video, common-area, or flexible preferences are compatible.
5. Area: in-person help has a practical nearby route and agreed common meeting point.

## 3. Suggested ranking

After hard filters, rank possible volunteers using simple, inspectable rules:

```text
score = 0
if exact task fit:       score += 30
if duration fits:        score += 25
if format matches:       score += 20
if area is practical:    score += 15
if availability aligns:  score += 10
```

The scores are suggestions, not decisions. A coordinator may choose another eligible volunteer because of recency, workload balance, accessibility, language, or a concern not represented in the score. The reason should be recorded.

## 4. AI-assisted workflow

An AI agent may:

- turn free text into a proposed task category, duration, timing, format, and broad area;
- flag words that may indicate an excluded or sensitive request;
- compare eligible volunteers against the five matching signals;
- draft a short explanation for each suggestion;
- identify missing information for coordinator follow-up.

The coordinator must review the original submission, confirm the structured fields, decide whether the task is eligible, and approve any contact. Sensitive form responses should not be copied into external AI services without an approved data arrangement.

## 5. Fairness and auditability

- Do not rank people using protected or irrelevant personal characteristics.
- Prefer transparent rules over opaque behavioural scores.
- Log the eligibility decision, match reasons, coordinator decision, and final outcome.
- Review who is repeatedly unfulfilled and whether the service design creates avoidable barriers.
- Let volunteers pause, narrow, or change their task preferences at any time.
