# Help Nearby pilot operations

This playbook turns the public promise into a repeatable, human-reviewed service. It is designed for a small neighbourhood pilot operated from Google Forms and private Google Sheets before a dedicated backend is necessary.

## Roles

- Resident: requests one short, non-emergency task.
- Volunteer: offers a 10, 20, 30, or 60-minute window and chooses suitable task types and formats.
- Coordinator: reviews safety, proposes a match, contacts both people, records the outcome, and handles concerns.
- Community partner: helps reach residents, provides a familiar shared space, and joins the feedback loop.

## Request lifecycle

Every request should have one status:

1. `New` — submitted and not yet reviewed.
2. `Needs clarification` — missing information or uncertain boundaries.
3. `Eligible` — suitable for the pilot and ready for matching.
4. `Match proposed` — one or more volunteers identified.
5. `Awaiting confirmation` — volunteer or resident has been contacted.
6. `Confirmed` — both people understand the time, format, task, and boundaries.
7. `Completed` — help happened and the outcome was recorded.
8. `Unfulfilled` — no suitable available volunteer was found.
9. `Cancelled` — resident or volunteer withdrew.
10. `Escalated` — a concern requires the pilot lead's review.

## Two queues

- Same day: assistance requested for later that day. It is never positioned as urgent or guaranteed.
- Scheduled: assistance requested 24 hours to seven days ahead.

Emergency requests should not enter either queue. Direct the person to the appropriate emergency or professional service.

## Coordinator checklist

Before suggesting a match:

1. Read the full request and remove unnecessary sensitive detail from working notes.
2. Confirm that the task is short, specific, non-emergency, and inside the pilot boundaries.
3. Confirm duration, timing, format, broad area, and a safe common meeting point if applicable.
4. Filter to reviewed volunteers who opted into the task and format.
5. Compare fit using the documented matching model.
6. Record why the leading suggestion fits and any concern that remains.
7. Contact the volunteer without disclosing more resident information than needed.
8. After the volunteer accepts, confirm the plan separately with the resident.
9. Record completion, cancellation, or non-fulfilment and request brief feedback.

## Suggested Google Sheets workspace

Use private sheets with access limited to coordinators.

### Requests

`Request ID`, `Submitted at`, `Status`, `Queue`, `Task category`, `Task summary`, `Duration`, `Preferred date/time`, `Format`, `Broad area`, `Resident contact`, `Safety notes`, `Matched volunteer ID`, `Outcome`, `Closed at`.

### Volunteers

`Volunteer ID`, `Name`, `Contact`, `Age confirmed`, `Review status`, `Approved task types`, `Formats`, `Broad areas`, `Availability window`, `Duration`, `Last contacted`, `Active/inactive`, `Coordinator notes`.

### Match log

`Match ID`, `Request ID`, `Volunteer ID`, `Suggested at`, `Reasons`, `Coordinator decision`, `Volunteer response`, `Resident confirmation`, `Final status`, `Completed at`.

### Incidents and concerns

Keep this sheet restricted further. Record `Incident ID`, `Date`, `Related request/match`, `Category`, `Immediate action`, `People notified`, `Follow-up owner`, `Resolution`, and `Closed at`.

## Pilot review cadence

- Daily while active: review new requests, ageing cases, confirmations, and concerns.
- Weekly: review demand, response time, completion, cancellations, unfulfilled requests, and feedback themes.
- Monthly: review whether task boundaries, volunteer checks, and active areas should change.

Publish only aggregated figures that cannot identify participants. Never turn illustrative website scenarios into claimed outcomes.
