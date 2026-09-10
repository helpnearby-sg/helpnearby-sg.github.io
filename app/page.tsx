"use client";

/* eslint-disable @next/next/no-img-element -- Static GitHub Pages build uses public SVG assets. */

import { useState } from "react";

type IconName =
  | "arrow"
  | "check"
  | "clock"
  | "device"
  | "form"
  | "menu"
  | "parcel"
  | "people"
  | "phone"
  | "pin"
  | "route"
  | "shield";

type FormRole = "resident" | "volunteer";

type UseCase = {
  id: string;
  title: string;
  shortTitle: string;
  duration: number;
  format: string;
  area: string;
  icon: IconName;
  request: string;
  match: string;
  help: string;
  reasons: string[];
  boundary: string;
};

const durations = [10, 20, 30, 60];

const residentFormUrl =
  "https://docs.google.com/forms/d/e/1FAIpQLSfgNYkt0JN6puykb5vSNCORkcOaYT9ZTpZaZV_o0u2e3yZl_g/viewform?embedded=true";
const volunteerFormUrl =
  "https://docs.google.com/forms/d/e/1FAIpQLScA9XsiBg8_PA2AdQR7tJfPcbIEtU4WMjj0QtSxKxkMooFLbw/viewform?embedded=true";

const useCases: UseCase[] = [
  {
    id: "screen",
    title: "Understand a confusing screen",
    shortTitle: "Screen guidance",
    duration: 10,
    format: "Voice or video call",
    area: "Queenstown · by call",
    icon: "device",
    request: "A resident wants help understanding a public-service screen.",
    match: "A reviewed digital guide has ten minutes available by call.",
    help: "They explain the options; the resident chooses what to do.",
    reasons: ["10-minute window", "Call available", "Digital guidance fit"],
    boundary: "No passwords, banking details, or remote access to the resident’s device.",
  },
  {
    id: "parcel",
    title: "Collect a prepaid parcel",
    shortTitle: "Parcel collection",
    duration: 20,
    format: "Nearby common area",
    area: "Tampines · common area",
    icon: "parcel",
    request: "A resident needs a prepaid parcel collected nearby.",
    match: "A reviewed volunteer nearby has twenty minutes for collections.",
    help: "They meet at the agreed common area for the handoff.",
    reasons: ["20-minute window", "Area matches", "Collection task fit"],
    boundary: "The volunteer never advances money, enters a private home, or handles account details.",
  },
  {
    id: "groceries",
    title: "Pick up prepaid groceries",
    shortTitle: "Grocery collection",
    duration: 30,
    format: "Nearby common area",
    area: "Toa Payoh · common area",
    icon: "people",
    request: "A resident needs a small prepaid grocery order collected.",
    match: "A nearby volunteer has thirty minutes for a light errand.",
    help: "They collect the order and meet in the agreed shared space.",
    reasons: ["30-minute window", "Nearby route", "Light errand fit"],
    boundary: "Only small prepaid orders are suitable. No cash, heavy lifting, or transport is involved.",
  },
  {
    id: "setup",
    title: "Set up an everyday digital service",
    shortTitle: "Device setup",
    duration: 60,
    format: "Call or common area",
    area: "Bedok · library or by call",
    icon: "phone",
    request: "A resident wants patient help setting up an everyday digital service.",
    match: "A reviewed volunteer with relevant experience has an hour.",
    help: "They work at the resident’s pace and finish with a simple recap.",
    reasons: ["60-minute window", "Format flexible", "Relevant experience"],
    boundary: "The resident controls the device throughout and does not share passwords or private information.",
  },
];

const journey = [
  {
    title: "Request submitted",
    copy: "Share the task, time, format, and general area.",
  },
  {
    title: "Safety review",
    copy: "A coordinator checks the scope and safety boundaries.",
  },
  {
    title: "Match suggested",
    copy: "AI compares eligible volunteers and explains why they fit.",
  },
  {
    title: "People confirm",
    copy: "The coordinator, volunteer, and resident confirm the plan.",
  },
  {
    title: "Help happens",
    copy: "Support happens by call or at an agreed common area.",
  },
  {
    title: "Outcome recorded",
    copy: "Record the result, feedback, and any follow-up.",
  },
];

const matchingSignals = [
  { label: "Safety", copy: "Inside the pilot boundaries." },
  { label: "Task fit", copy: "A help type they chose." },
  { label: "Time fit", copy: "Fits their available minutes." },
  { label: "Format", copy: "Call or common-area preferences align." },
  { label: "Area", copy: "The nearby route is practical." },
];

const pilotMeasures = [
  {
    title: "Demand",
    copy: "Requests by task, format, time, and area.",
  },
  {
    title: "Responsiveness",
    copy: "Review time and volunteer response time.",
  },
  {
    title: "Completion",
    copy: "Completed, cancelled, and unfulfilled requests.",
  },
  {
    title: "Experience",
    copy: "Feedback, repeat participation, and concerns.",
  },
];

function LineIcon({ name }: { name: IconName }) {
  const common = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  if (name === "pin") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path {...common} d="M19 10.2c0 5.1-7 10.2-7 10.2S5 15.3 5 10.2a7 7 0 1 1 14 0Z" />
        <circle {...common} cx="12" cy="10" r="2.1" />
      </svg>
    );
  }

  if (name === "phone") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path {...common} d="M7.2 4.5 5.6 5.8c-.8.7-.9 1.8-.5 2.7 2.2 5.1 6.2 7.9 10.5 9.9.9.4 2 .1 2.6-.7l1.1-1.7-3.6-2.5-1.5 1.3c-2.2-1.1-4-2.7-5.2-4.8l1-1.7-2.8-3.8Z" />
      </svg>
    );
  }

  if (name === "parcel") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path {...common} d="m4.5 7.5 7.5-3 7.5 3v9l-7.5 3-7.5-3v-9Z" />
        <path {...common} d="m4.8 7.7 7.2 3 7.2-3M12 10.7v8.5M8.5 5.9 15.7 9" />
      </svg>
    );
  }

  if (name === "device") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect {...common} x="6.5" y="3.8" width="11" height="16.4" rx="2" />
        <path {...common} d="M10 17.2h4M10.5 6.6h3" />
      </svg>
    );
  }

  if (name === "shield") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path {...common} d="M12 3.8 18.5 6v5.1c0 4.2-2.6 7.4-6.5 9.1-3.9-1.7-6.5-4.9-6.5-9.1V6L12 3.8Z" />
        <path {...common} d="m9.1 12 1.9 1.9 4-4" />
      </svg>
    );
  }

  if (name === "clock") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle {...common} cx="12" cy="12" r="8" />
        <path {...common} d="M12 7.5v4.8l3 1.7" />
      </svg>
    );
  }

  if (name === "people") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle {...common} cx="9" cy="8" r="2.8" />
        <path {...common} d="M3.8 18.5c.4-3 2.1-4.6 5.2-4.6s4.8 1.6 5.2 4.6M16.5 6.2a2.4 2.4 0 0 1 0 4.7M16.3 14c2.4.3 3.7 1.7 3.9 4.5" />
      </svg>
    );
  }

  if (name === "check") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path {...common} d="m5 12.5 4.2 4.2L19 7" />
      </svg>
    );
  }

  if (name === "form") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect {...common} x="5" y="3.8" width="14" height="16.4" rx="2.2" />
        <path {...common} d="M8.5 8h7M8.5 12h7M8.5 16h4" />
      </svg>
    );
  }

  if (name === "menu") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path {...common} d="M5 7.5h14M5 12h14M5 16.5h14" />
      </svg>
    );
  }

  if (name === "route") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle {...common} cx="6.5" cy="17.5" r="2.2" />
        <circle {...common} cx="17.5" cy="6.5" r="2.2" />
        <path {...common} d="M8.7 17.5h2.2c4.4 0 1.9-11 6.6-11" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path {...common} d="M5 12h13M13 7l5 5-5 5" />
    </svg>
  );
}

export default function Home() {
  const [duration, setDuration] = useState(30);
  const [selectedCaseId, setSelectedCaseId] = useState(useCases[0].id);
  const [formRole, setFormRole] = useState<FormRole>("resident");
  const [menuOpen, setMenuOpen] = useState(false);

  const selectedCase =
    useCases.find((useCase) => useCase.id === selectedCaseId) ?? useCases[0];

  const activeForm =
    formRole === "resident"
      ? {
          label: "For residents",
          title: "Request one small piece of help.",
          copy: "Share the task, timing, format, and general area. A person will review it.",
          url: residentFormUrl,
          externalUrl: residentFormUrl.replace("?embedded=true", ""),
          iframeTitle: "Request Help Nearby form",
        }
      : {
          label: "For volunteers",
          title: "Offer a window that already fits your day.",
          copy: "Choose your time, help types, format, and general area.",
          url: volunteerFormUrl,
          externalUrl: volunteerFormUrl.replace("?embedded=true", ""),
          iframeTitle: "Volunteer with Help Nearby form",
        };

  const openForm = (role: FormRole) => {
    setFormRole(role);
  };

  return (
    <main>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      <header className="site-header">
        <a className="brand" href="#top" aria-label="Help Nearby home" onClick={() => setMenuOpen(false)}>
          <img className="brand-lockup" src="./help-nearby-logo.svg" alt="" />
          <span className="pilot-badge">Pilot</span>
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="site-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <LineIcon name="menu" />
          Menu
        </button>

        <nav id="site-navigation" className="site-nav" aria-label="Main navigation" data-open={menuOpen}>
          <a href="#how-it-works" onClick={() => setMenuOpen(false)}>How it works</a>
          <a href="./stories/" onClick={() => setMenuOpen(false)}>Stories</a>
          <a href="#ai-assistance" onClick={() => setMenuOpen(false)}>Matching</a>
          <a href="#safety" onClick={() => setMenuOpen(false)}>Safety</a>
          <a href="./contact/" onClick={() => setMenuOpen(false)}>Contact</a>
          <a
            className="nav-cta"
            href="#join"
            onClick={() => { openForm("volunteer"); setMenuOpen(false); }}
          >
            Share your time <LineIcon name="arrow" />
          </a>
        </nav>
      </header>

      <div id="main-content">
        <section className="hero" id="top">
          <div className="hero-copy">
            <p className="hero-location">
              <span className="status-dot" aria-hidden="true" />
              Built for Singapore neighbourhoods · pilot now open
            </p>
            <h1>
              Small moments.
              <br />
              <span>Useful help.</span>
            </h1>
            <p className="hero-lede">
              A thoughtful pilot matching small everyday needs with reviewed
              volunteers who have 10, 20, 30, or 60 minutes.
            </p>
            <div className="hero-actions">
              <a
                className="button button-primary"
                href="#join"
                onClick={() => openForm("resident")}
              >
                Request pilot help <LineIcon name="arrow" />
              </a>
              <a
                className="button button-secondary"
                href="#join"
                onClick={() => openForm("volunteer")}
              >
                Share a spare moment
              </a>
            </div>
            <p className="hero-note">
              <span className="signal-mark" aria-hidden="true" />
              By call or nearby · free to use · human-reviewed
            </p>
          </div>

          <div className="switchboard" aria-label="Illustrative AI-assisted nearby match">
            <div className="switchboard-head">
              <div>
                <span className="board-label">Example match</span>
                <h2>
                  One request.
                  <br />
                  <em>One suitable person.</em>
                </h2>
              </div>
              <span className="board-status">
                <i aria-hidden="true" /> Human reviewed
              </span>
            </div>
            <div className="board-meta">
              <span>Tampines · common area</span>
              <span>Window 20 min</span>
            </div>
            <article className="board-row request-row">
              <div className="row-icon">
                <LineIcon name="parcel" />
              </div>
              <div className="row-copy">
                <span className="row-label">Resident request</span>
                <h3>Collect a prepaid parcel</h3>
                <p>Near a shared neighbourhood space</p>
              </div>
              <span className="row-time">20m</span>
            </article>
            <div className="match-bridge">
              <span>
                <i aria-hidden="true" /> AI-assisted suggestion
              </span>
            </div>
            <article className="board-row volunteer-row">
              <div className="avatar" aria-hidden="true">
                J
              </div>
              <div className="row-copy">
                <span className="row-label">Volunteer available</span>
                <h3>Jamie has 20 minutes</h3>
                <p>Practical help · nearby</p>
              </div>
              <span className="verified-mark" aria-label="Human reviewed">
                <LineIcon name="shield" />
              </span>
            </article>
            <p className="example-disclosure">
              Illustrative scenario only. No personal data is shown.
            </p>
          </div>
        </section>

        <section className="signal-band" aria-label="Pilot operating status">
          <div className="signal-intro">
            <p>Spare moments—the small windows already in your day.</p>
          </div>
          <div className="signal-times">
            {durations.map((minutes) => (
              <span key={minutes}>
                <strong>{minutes}</strong>
                <small>min</small>
              </span>
            ))}
          </div>
          <p className="signal-caption">No fixed shifts. Choose what fits.</p>
        </section>

        <section className="section journey-section" id="how-it-works">
          <div className="section-heading split-heading">
            <div>
              <h2>From one request to a completed handoff.</h2>
            </div>
            <p>
              AI helps organise and compare. A person reviews every decision.
            </p>
          </div>

          <ol className="journey-grid">
            {journey.map((step, index) => (
              <li key={step.title}>
                <span className="journey-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="journey-icon">
                  <LineIcon
                    name={
                      index === 0
                        ? "form"
                        : index === 1
                          ? "shield"
                          : index === 2
                            ? "route"
                            : index === 3
                              ? "people"
                              : index === 4
                                ? "phone"
                                : "check"
                    }
                  />
                </div>
                <h3>{step.title}</h3>
                <p>{step.copy}</p>
              </li>
            ))}
          </ol>

          <div className="service-note">
            <LineIcon name="clock" />
            <p>
              <strong>Two queues.</strong> Same-day requests are for later that day;
              scheduled requests are 24 hours to seven days ahead. Non-emergency,
              with no guaranteed match.
            </p>
          </div>
        </section>

        <section className="section use-cases-section" id="use-cases">
          <div className="section-heading split-heading">
            <div>
              <h2>What a useful match can look like.</h2>
            </div>
            <p>
              Four local, illustrative journeys—examples of the model, not testimonials.
            </p>
          </div>

          <div className="case-explorer">
            <div className="case-selector" aria-label="Choose an example journey">
              {useCases.map((useCase) => (
                <button
                  key={useCase.id}
                  type="button"
                  className={selectedCase.id === useCase.id ? "selected" : ""}
                  onClick={() => setSelectedCaseId(useCase.id)}
                  aria-pressed={selectedCase.id === useCase.id}
                >
                  <span className="case-selector-icon">
                    <LineIcon name={useCase.icon} />
                  </span>
                  <span>
                    <strong>{useCase.shortTitle}</strong>
                    <small>{useCase.duration} min · {useCase.format}</small>
                  </span>
                </button>
              ))}
            </div>

            <article className="case-panel" aria-live="polite">
              <div className="case-panel-head">
                <div>
                  <span className="case-label">Illustrative journey</span>
                  <h3>{selectedCase.title}</h3>
                </div>
                <div className="case-meta">
                  <span>{selectedCase.duration} minutes</span>
                  <span>{selectedCase.format}</span>
                  <span>{selectedCase.area}</span>
                </div>
              </div>

              <div className="case-route">
                <div>
                  <span className="route-marker">
                    <LineIcon name="form" />
                  </span>
                  <div>
                    <small>Resident shares</small>
                    <p>{selectedCase.request}</p>
                  </div>
                </div>
                <div>
                  <span className="route-marker">
                    <LineIcon name="route" />
                  </span>
                  <div>
                    <small>Suitable match</small>
                    <p>{selectedCase.match}</p>
                  </div>
                </div>
                <div>
                  <span className="route-marker">
                    <LineIcon name="check" />
                  </span>
                  <div>
                    <small>Help happens</small>
                    <p>{selectedCase.help}</p>
                  </div>
                </div>
              </div>

              <div className="case-fit">
                <div>
                  <strong>Why this suggestion fits</strong>
                  <ul>
                    {selectedCase.reasons.map((reason) => (
                      <li key={reason}>
                        <LineIcon name="check" /> {reason}
                      </li>
                    ))}
                  </ul>
                </div>
                <p>
                  <LineIcon name="shield" />
                  <span><strong>Safety boundary</strong>{selectedCase.boundary}</span>
                </p>
              </div>
            </article>
          </div>
        </section>

        <section className="agent-section section" id="ai-assistance">
          <div className="agent-copy">
            <h2>
              AI does the sorting.
              <br />
              <em>People make the call.</em>
            </h2>
            <p>
              The agent structures requests, flags unsuitable tasks, and explains
              suitable matches. A coordinator makes every decision.
            </p>
            <p className="agent-rule">
              <span className="signal-mark" aria-hidden="true" />
              <span>
                <strong>Human-in-the-loop.</strong> AI never approves volunteers,
                promises a match, or contacts anyone.
              </span>
            </p>
          </div>

          <div className="matching-model">
            <div className="matching-head">
              <span>Matching checklist</span>
              <small>All five must make sense</small>
            </div>
            <div className="matching-signals">
              {matchingSignals.map((signal, index) => (
                <div key={signal.label}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <p><strong>{signal.label}</strong>{signal.copy}</p>
                  <LineIcon name="check" />
                </div>
              ))}
            </div>
            <div className="matching-decision">
              <LineIcon name="people" />
              <p><strong>Coordinator decision</strong>Review, contact, and confirm.</p>
            </div>
          </div>
        </section>

        <section className="section help-section" id="help">
          <div className="help-copy">
            <h2>Everyday tasks feel lighter with a little nearby help.</h2>
            <p>
              Short, practical support by call or in a familiar shared space.
            </p>
            <div className="boundary-note">
              <span className="boundary-icon">
                <LineIcon name="shield" />
              </span>
              <p>
                <strong>Clear boundaries keep the pilot safe.</strong>
                No cash, banking, passwords, medical care, transport, heavy
                lifting, personal care, or emergencies.
              </p>
            </div>
          </div>

          <div className="task-list">
            <article>
              <span className="task-symbol"><LineIcon name="parcel" /></span>
              <div><h3>Prepaid collection</h3><p>Parcels or small grocery orders, handed over in a common area.</p></div>
            </article>
            <article>
              <span className="task-symbol"><LineIcon name="people" /></span>
              <div><h3>Simple shopping</h3><p>Small prepaid purchases, with no volunteer cash handling.</p></div>
            </article>
            <article>
              <span className="task-symbol"><LineIcon name="device" /></span>
              <div><h3>Digital guidance</h3><p>Everyday settings, calls, messaging, or simple forms.</p></div>
            </article>
            <article>
              <span className="task-symbol"><LineIcon name="clock" /></span>
              <div><h3>Practical help</h3><p>Other short, non-urgent needs within the pilot boundaries.</p></div>
            </article>
          </div>
        </section>

        <section className="time-section section">
          <div className="time-card">
            <div className="time-card-copy">
              <h2>Your spare time is enough.</h2>
              <p>
                No shifts or long-term commitment. Offer only the time and help
                that feel right for you.
              </p>
              <a
                className="text-link light-link"
                href="#join"
                onClick={() => openForm("volunteer")}
              >
                Join the pilot <LineIcon name="arrow" />
              </a>
            </div>

            <div className="time-selector" aria-label="Choose an example availability window">
              <span className="selector-label">I have time for</span>
              <div className="duration-buttons">
                {durations.map((minutes) => (
                  <button
                    key={minutes}
                    type="button"
                    className={duration === minutes ? "selected" : ""}
                    onClick={() => setDuration(minutes)}
                    aria-pressed={duration === minutes}
                  >
                    <strong>{minutes}</strong>
                    <span>minutes</span>
                  </button>
                ))}
              </div>
              <div className="selector-result" aria-live="polite">
                <span className="pulse-dot" aria-hidden="true" />
                <p>
                  <strong>{duration} minutes available</strong>
                  <br />
                  Only requests that fit this window would be considered.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="section safety-section" id="safety">
          <div className="section-heading split-heading">
            <div>
              <h2>Small, clear boundaries help everyone feel comfortable.</h2>
            </div>
            <p>
              Clear scope, minimal data, shared spaces, and visible human decisions.
            </p>
          </div>

          <div className="safety-list">
            <article><span><LineIcon name="shield" /></span><div><h3>Reviewed adults</h3><p>Volunteers are 18+ and complete a basic review.</p></div></article>
            <article><span><LineIcon name="pin" /></span><div><h3>Shared spaces</h3><p>Meet in familiar common areas, not private homes.</p></div></article>
            <article><span><LineIcon name="clock" /></span><div><h3>No guarantee</h3><p>Every match depends on suitability and availability.</p></div></article>
            <article><span><LineIcon name="phone" /></span><div><h3>Stay in control</h3><p>Residents control their device and private information.</p></div></article>
          </div>

          <div className="privacy-panel">
            <div>
              <LineIcon name="form" />
              <h3>Data used for coordination</h3>
              <p>Responses are used only to review, contact, and coordinate.</p>
            </div>
            <div>
              <LineIcon name="shield" />
              <h3>Share only what is needed</h3>
              <p>Never submit passwords, bank details, or medical information.</p>
            </div>
            <div>
              <LineIcon name="people" />
              <h3>Questions or removal</h3>
              <p>Email <a href="mailto:help.nearbysg@gmail.com">help.nearbysg@gmail.com</a> to correct or remove a response.</p>
            </div>
          </div>
        </section>

        <section className="section accountability-section" id="transparency">
          <div className="section-heading split-heading">
            <div><h2>A pilot should show its work.</h2></div>
            <p>
              We will publish real evidence as the pilot learns—never invented
              numbers or testimonials.
            </p>
          </div>
          <div className="measure-grid">
            {pilotMeasures.map((measure) => (
              <article key={measure.title}>
                <span><LineIcon name="check" /></span>
                <h3>{measure.title}</h3>
                <p>{measure.copy}</p>
              </article>
            ))}
          </div>
          <p className="evidence-note">
            <span className="status-dot" aria-hidden="true" />
            Pilot intake is open. No public outcome metrics are claimed yet.
          </p>
        </section>

        <section className="section intake-section" id="join">
          <div className="section-heading split-heading">
            <div><h2>Choose how you want to take part.</h2></div>
            <p>
              Both forms are open. Every submission starts with a human review.
            </p>
          </div>

          <div className="form-role-switcher" aria-label="Choose a pilot form">
            <button
              type="button"
              className={formRole === "resident" ? "selected" : ""}
              onClick={() => setFormRole("resident")}
              aria-pressed={formRole === "resident"}
            >
              <LineIcon name="form" />
              <span><strong>I need help</strong><small>Resident request</small></span>
            </button>
            <button
              type="button"
              className={formRole === "volunteer" ? "selected" : ""}
              onClick={() => setFormRole("volunteer")}
              aria-pressed={formRole === "volunteer"}
            >
              <LineIcon name="people" />
              <span><strong>I can help</strong><small>Volunteer interest</small></span>
            </button>
          </div>

          <div className="active-form-shell">
            <div className="active-form-intro">
              <span>{activeForm.label}</span>
              <h3>{activeForm.title}</h3>
              <p>{activeForm.copy}</p>
              <ul>
                <li><LineIcon name="check" /> Reviewed by a person</li>
                <li><LineIcon name="check" /> Non-emergency pilot</li>
                <li><LineIcon name="check" /> No match is guaranteed</li>
              </ul>
              <a href={activeForm.externalUrl} target="_blank" rel="noreferrer">
                Open the form in a new tab <LineIcon name="arrow" />
              </a>
            </div>
            <div className="embedded-form-frame">
              <iframe
                key={formRole}
                src={activeForm.url}
                title={activeForm.iframeTitle}
                loading="lazy"
              />
            </div>
          </div>
          <p className="form-privacy-note">
            Responses are kept in our private pilot workspace for review and coordination.
          </p>
        </section>

        <section className="section partner-section" id="partners">
          <div>
            <h2>Let’s learn with one neighbourhood first.</h2>
          </div>
          <div>
            <p>
              We welcome Community Clubs, resident networks, schools, libraries,
              and community organisations interested in testing a careful local pilot.
            </p>
            <div className="partner-needs">
              <span>Resident referrals</span>
              <span>HDB or community space</span>
              <span>Feedback loop</span>
            </div>
            <a className="button partner-button" href="mailto:help.nearbysg@gmail.com">
              Discuss a pilot <LineIcon name="arrow" />
            </a>
          </div>
        </section>

        <section className="section faq-section">
          <div className="section-heading narrow">
            <h2>Before you take part</h2>
          </div>
          <div className="faq-list">
            <details><summary>What happens after I submit?<span aria-hidden="true">+</span></summary><p>A coordinator reviews it and follows up if it fits the pilot. A match is not guaranteed.</p></details>
            <details><summary>Is Help Nearby an emergency service?<span aria-hidden="true">+</span></summary><p>No. Help Nearby is only for simple, non-urgent everyday requests. For emergencies, contact the appropriate emergency service.</p></details>
            <details><summary>Can help happen by call?<span aria-hidden="true">+</span></summary><p>Yes. Voice or video may suit some tasks. You stay in control of your device and information.</p></details>
            <details><summary>Does it cost anything?<span aria-hidden="true">+</span></summary><p>No. The pilot is free for residents, and volunteers are not paid or tipped.</p></details>
          </div>
        </section>
      </div>

      <footer>
        <div className="footer-identity">
          <a className="brand footer-brand" href="#top">
            <img className="brand-lockup" src="./help-nearby-logo.svg" alt="Help Nearby" />
          </a>
          <p>Spare time, matched with simple needs nearby.</p>
        </div>
        <div className="footer-links">
          <a href="#how-it-works">How it works</a>
          <a href="./stories/">Stories</a>
          <a href="#safety">Safety</a>
          <a href="#transparency">Transparency</a>
          <a href="./contact/">Contact</a>
        </div>
        <div className="footer-contact">
          <a href="mailto:help.nearbysg@gmail.com">help.nearbysg@gmail.com</a>
          <span>Independent non-profit pilot · Singapore</span>
        </div>
      </footer>
    </main>
  );
}
