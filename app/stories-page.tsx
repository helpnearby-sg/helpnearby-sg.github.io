/* eslint-disable @next/next/no-img-element -- Static GitHub Pages build uses public SVG assets. */

type Story = {
  number: string;
  title: string;
  place: string;
  duration: string;
  format: string;
  need: string;
  fit: string;
  outcome: string;
  boundary: string;
};

const stories: Story[] = [
  {
    number: "01",
    title: "A clearer screen before lunch",
    place: "Queenstown",
    duration: "10 minutes",
    format: "Video call",
    need: "A resident wants help enlarging text and understanding a public-service information screen.",
    fit: "A reviewed volunteer has ten minutes, speaks the resident’s preferred language, and is comfortable explaining phone settings.",
    outcome: "The text is easier to read, and the resident understands the next step before ending the call.",
    boundary: "The resident keeps control of the device. No password, account detail, or remote access is shared.",
  },
  {
    number: "02",
    title: "A parcel collected on the way home",
    place: "Tampines",
    duration: "20 minutes",
    format: "Common-area handoff",
    need: "A resident needs a prepaid parcel collected from a nearby locker before the collection window closes.",
    fit: "A reviewed volunteer is already walking past the locker and has a twenty-minute window.",
    outcome: "The parcel is collected and handed over at an agreed HDB common area.",
    boundary: "No cash changes hands, and the volunteer does not enter a private home.",
  },
  {
    number: "03",
    title: "A small grocery order brought nearby",
    place: "Toa Payoh",
    duration: "30 minutes",
    format: "Neighbourhood errand",
    need: "A resident needs a few prepaid groceries collected from a neighbourhood shop.",
    fit: "A nearby volunteer has thirty minutes and selected light collection tasks in that postal sector.",
    outcome: "The order is collected and handed over in a familiar shared space near the resident’s block.",
    boundary: "Only light, prepaid items are included. No cash, heavy lifting, or transport is involved.",
  },
  {
    number: "04",
    title: "Patient device setup at the library",
    place: "Bedok",
    duration: "60 minutes",
    format: "Public library meet-up",
    need: "A resident wants patient guidance with accessibility settings, messaging, and a video call.",
    fit: "A reviewed volunteer has an hour, relevant experience, and prefers helping in a public community space.",
    outcome: "The resident practises the steps and leaves with a short written recap for later.",
    boundary: "The resident enters all private information and remains in control of the device throughout.",
  },
];

function Arrow() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13M13 7l5 5-5 5" /></svg>;
}

export default function StoriesPage() {
  return (
    <main className="stories-page">
      <a className="skip-link" href="#stories-content">Skip to content</a>

      <header className="site-header stories-header">
        <a className="brand" href="../" aria-label="Help Nearby home">
          <img className="brand-lockup" src="../help-nearby-logo.svg" alt="" />
          <span className="pilot-badge">Pilot</span>
        </a>
        <nav className="contact-nav" aria-label="Stories page navigation">
          <a href="../">Home</a>
          <a href="../#how-it-works">How it works</a>
          <a href="../#safety">Safety</a>
          <a href="../contact/">Contact</a>
          <a className="nav-cta" href="../#join">Take part <Arrow /></a>
        </nav>
      </header>

      <div id="stories-content">
        <section className="stories-hero">
          <div>
            <p className="stories-eyebrow">Singapore neighbourhood pilot</p>
            <h1>Small tasks.<br /><span>Meaningful outcomes.</span></h1>
          </div>
          <div className="stories-intro">
            <p>
              Four examples of how a spare 10, 20, 30, or 60 minutes could fit
              an everyday need—by call or in a familiar public space.
            </p>
            <div className="composite-notice">
              <strong>Illustrative composite scenarios</strong>
              <span>These are not real participants or completed Help Nearby cases. They show how the pilot could work.</span>
            </div>
          </div>
        </section>

        <section className="stories-grid" aria-label="Illustrative Help Nearby stories">
          {stories.map((story) => (
            <article className="story-card" key={story.number}>
              <div className="story-card-head">
                <span>{story.number}</span>
                <div className="story-tags">
                  <span>{story.place}</span>
                  <span>{story.duration}</span>
                </div>
              </div>
              <h2>{story.title}</h2>
              <p className="story-format">{story.format}</p>
              <dl>
                <div><dt>What was needed</dt><dd>{story.need}</dd></div>
                <div><dt>Why the match fits</dt><dd>{story.fit}</dd></div>
                <div><dt>Intended outcome</dt><dd>{story.outcome}</dd></div>
              </dl>
              <p className="story-boundary"><strong>Safety boundary</strong>{story.boundary}</p>
            </article>
          ))}
        </section>

        <section className="stories-local">
          <div>
            <p className="stories-eyebrow">Designed for neighbourhood life</p>
            <h2>Local enough to feel familiar. Careful enough to earn trust.</h2>
          </div>
          <div className="local-points">
            <p><strong>Familiar places</strong>HDB common areas, Community Clubs, and public libraries can make suitable meeting points.</p>
            <p><strong>Practical location matching</strong>A general area or postal sector is enough for initial matching; exact details stay private until people confirm.</p>
            <p><strong>Community-led learning</strong>We welcome resident networks, schools, and local organisations interested in testing a careful pilot.</p>
          </div>
        </section>

        <section className="stories-cta">
          <div><span>Pilot intake is open</span><h2>Could one small task make your day easier?</h2></div>
          <div>
            <a className="button button-primary" href="../#join">Request pilot help <Arrow /></a>
            <a className="button button-secondary" href="../#join">Share your time</a>
          </div>
        </section>
      </div>

      <footer className="contact-footer">
        <div className="footer-identity">
          <a className="brand footer-brand" href="../"><img className="brand-lockup" src="../help-nearby-logo.svg" alt="Help Nearby" /></a>
          <p>Spare time, matched with simple needs nearby.</p>
        </div>
        <div className="footer-links"><a href="../">Home</a><a href="../#safety">Safety</a><a href="../contact/">Contact</a></div>
        <div className="footer-contact"><a href="mailto:help.nearbysg@gmail.com">help.nearbysg@gmail.com</a><span>Independent non-profit pilot · Singapore</span></div>
      </footer>
    </main>
  );
}
