/* eslint-disable @next/next/no-img-element -- Static GitHub Pages build uses public SVG assets. */

const residentFormUrl =
  "https://docs.google.com/forms/d/e/1FAIpQLSfgNYkt0JN6puykb5vSNCORkcOaYT9ZTpZaZV_o0u2e3yZl_g/viewform";
const volunteerFormUrl =
  "https://docs.google.com/forms/d/e/1FAIpQLScA9XsiBg8_PA2AdQR7tJfPcbIEtU4WMjj0QtSxKxkMooFLbw/viewform";

function ContactIcon({ name }: { name: "arrow" | "mail" | "people" | "shield" }) {
  const common = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  if (name === "mail") {
    return <svg viewBox="0 0 24 24" aria-hidden="true"><rect {...common} x="3.5" y="5.5" width="17" height="13" rx="2" /><path {...common} d="m5 7 7 5.5L19 7" /></svg>;
  }

  if (name === "people") {
    return <svg viewBox="0 0 24 24" aria-hidden="true"><circle {...common} cx="9" cy="8" r="2.8" /><path {...common} d="M3.8 18.5c.4-3 2.1-4.6 5.2-4.6s4.8 1.6 5.2 4.6M16.5 6.2a2.4 2.4 0 0 1 0 4.7M16.3 14c2.4.3 3.7 1.7 3.9 4.5" /></svg>;
  }

  if (name === "shield") {
    return <svg viewBox="0 0 24 24" aria-hidden="true"><path {...common} d="M12 3.8 18.5 6v5.1c0 4.2-2.6 7.4-6.5 9.1-3.9-1.7-6.5-4.9-6.5-9.1V6L12 3.8Z" /><path {...common} d="m9.1 12 1.9 1.9 4-4" /></svg>;
  }

  return <svg viewBox="0 0 24 24" aria-hidden="true"><path {...common} d="M5 12h13M13 7l5 5-5 5" /></svg>;
}

const contactOptions = [
  {
    icon: "mail" as const,
    label: "Residents and volunteers",
    copy: "Questions about requesting help, volunteering, or an existing submission.",
    subject: "Help Nearby pilot enquiry",
  },
  {
    icon: "people" as const,
    label: "Community partners",
    copy: "Explore a careful neighbourhood pilot with your organisation or community.",
    subject: "Help Nearby community partnership",
  },
  {
    icon: "shield" as const,
    label: "Safety or data concern",
    copy: "Report a concern, correct information, or ask us to remove a response.",
    subject: "Help Nearby safety or data concern",
  },
];

export default function ContactPage() {
  return (
    <main className="contact-page">
      <a className="skip-link" href="#contact-content">Skip to content</a>

      <header className="site-header contact-header">
        <a className="brand" href="../" aria-label="Help Nearby home">
          <img className="brand-lockup" src="../help-nearby-logo.svg" alt="" />
          <span className="pilot-badge">Pilot</span>
        </a>
        <nav className="contact-nav" aria-label="Contact page navigation">
          <a href="../">Home</a>
          <a href="../stories/">Stories</a>
          <a href="../#how-it-works">How it works</a>
          <a href="../#safety">Safety</a>
          <a className="nav-cta" href="../#join">Take part <ContactIcon name="arrow" /></a>
        </nav>
      </header>

      <div id="contact-content">
        <section className="contact-hero">
          <div>
            <p className="contact-eyebrow"><span className="status-dot" aria-hidden="true" /> We would be glad to hear from you</p>
            <h1>Let’s talk.</h1>
            <p>
              Help Nearby is an early Singapore pilot. Questions, thoughtful
              feedback, and community introductions all help us build it carefully.
            </p>
          </div>
          <div className="contact-email-card">
            <span className="contact-icon"><ContactIcon name="mail" /></span>
            <div>
              <span>Email our pilot team</span>
              <a href="mailto:help.nearbysg@gmail.com">help.nearbysg@gmail.com</a>
              <p>We read every message. As a small pilot team, replies may take a few working days.</p>
            </div>
          </div>
        </section>

        <section className="contact-options" aria-labelledby="contact-options-title">
          <div className="contact-section-heading">
            <h2 id="contact-options-title">How can we help?</h2>
            <p>Choose a subject so your message reaches the right conversation.</p>
          </div>
          <div className="contact-option-grid">
            {contactOptions.map((option) => (
              <a
                key={option.label}
                href={`mailto:help.nearbysg@gmail.com?subject=${encodeURIComponent(option.subject)}`}
              >
                <span className="contact-icon"><ContactIcon name={option.icon} /></span>
                <div><h3>{option.label}</h3><p>{option.copy}</p></div>
                <ContactIcon name="arrow" />
              </a>
            ))}
          </div>
        </section>

        <section className="contact-actions">
          <div>
            <span>Ready to take part?</span>
            <h2>Use the pilot forms for requests and volunteer interest.</h2>
          </div>
          <div>
            <a className="button button-primary" href={residentFormUrl} target="_blank" rel="noreferrer">Request pilot help <ContactIcon name="arrow" /></a>
            <a className="button button-secondary" href={volunteerFormUrl} target="_blank" rel="noreferrer">Share your time</a>
          </div>
        </section>

        <p className="contact-safety-note">
          Help Nearby is not an emergency service. For urgent or emergency help,
          contact the appropriate local emergency service.
        </p>
      </div>

      <footer className="contact-footer">
        <div className="footer-identity">
          <a className="brand footer-brand" href="../">
            <img className="brand-lockup" src="../help-nearby-logo.svg" alt="Help Nearby" />
          </a>
          <p>Spare time, matched with simple needs nearby.</p>
        </div>
        <div className="footer-links">
          <a href="../">Home</a>
          <a href="../stories/">Stories</a>
          <a href="../#transparency">Transparency</a>
        </div>
        <div className="footer-contact">
          <a href="mailto:help.nearbysg@gmail.com">help.nearbysg@gmail.com</a>
          <span>Independent non-profit pilot · Singapore</span>
        </div>
      </footer>
    </main>
  );
}
