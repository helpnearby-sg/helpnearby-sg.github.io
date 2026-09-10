# Help Nearby

Help Nearby is a Singapore non-profit pilot that matches small windows of spare time with simple community needs. Residents can request non-emergency everyday help, while reviewed volunteers offer 10, 20, 30, or 60 minutes by call or in a nearby common area.

AI supports request structuring, safety triage, and explainable match suggestions. A human coordinator reviews every request and decides whether to contact a volunteer. The pilot is free, does not guarantee fulfilment, and does not provide emergency response.

Public website: <https://helpnearby-sg.github.io/>

Contact page: <https://helpnearby-sg.github.io/contact/>

Illustrative stories: <https://helpnearby-sg.github.io/stories/>

Contact: <help.nearbysg@gmail.com>

## Current pilot experience

- Two queues: later today, or scheduled 24 hours to seven days ahead
- Everyday help including prepaid collection, simple shopping, device setup, forms, and practical guidance
- Voice or video calls and agreed common-area meet-ups
- Published matching criteria: safety, task fit, time, format, and area
- Google Forms intake with private Google Sheets operations
- Clear safety boundaries, privacy guidance, and outcome measures

The use cases on the public site are explicitly labelled as illustrative composite scenarios. They are not real participants or completed Help Nearby cases. No participation numbers, completed-case claims, or testimonials are published before evidence exists.

## Operations and governance

- [Pilot operations](docs/PILOT_OPERATIONS.md)
- [Matching model](docs/MATCHING_MODEL.md)
- [Safety and privacy](docs/SAFETY_AND_PRIVACY.md)

## Run locally

```bash
npm install
npm run dev
```

Quality checks:

```bash
npm run lint
npm test
npm run typecheck
npm run build:pages
```

Pushes to `main` are deployed to GitHub Pages by the included workflow.
