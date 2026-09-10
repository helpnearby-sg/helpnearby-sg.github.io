import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const pageUrl = new URL("../app/page.tsx", import.meta.url);
const stylesUrl = new URL("../app/globals.css", import.meta.url);
const contactPageUrl = new URL("../app/contact-page.tsx", import.meta.url);
const contactHtmlUrl = new URL("../contact/index.html", import.meta.url);
const storiesPageUrl = new URL("../app/stories-page.tsx", import.meta.url);
const storiesHtmlUrl = new URL("../stories/index.html", import.meta.url);
const pagesConfigUrl = new URL("../vite.pages.config.ts", import.meta.url);

test("embeds the two public Google intake forms", async () => {
  const page = await readFile(pageUrl, "utf8");

  assert.match(page, /1FAIpQLSfgNYkt0JN6puykb5vSNCORkcOaYT9ZTpZaZV_o0u2e3yZl_g\/viewform\?embedded=true/);
  assert.match(page, /1FAIpQLScA9XsiBg8_PA2AdQR7tJfPcbIEtU4WMjj0QtSxKxkMooFLbw\/viewform\?embedded=true/);
  assert.match(page, /iframeTitle: "Request Help Nearby form"/);
  assert.match(page, /iframeTitle: "Volunteer with Help Nearby form"/);
  assert.match(page, /title=\{activeForm\.iframeTitle\}/);
});

test("does not expose private service credentials", async () => {
  const page = await readFile(pageUrl, "utf8");

  assert.doesNotMatch(page, /FEISHU_APP_ID|FEISHU_APP_SECRET|tenant_access_token/i);
  assert.doesNotMatch(page, /spreadsheetId|GOOGLE_API_KEY|private_key/i);
});

test("uses four spare-time windows and broad everyday-help positioning", async () => {
  const page = await readFile(pageUrl, "utf8");

  assert.match(page, /const durations = \[10, 20, 30, 60\]/);
  assert.match(page, /spare time/i);
  assert.match(page, /Prepaid collection/i);
  assert.match(page, /voice or video call/i);
  assert.doesNotMatch(page, /[㐀-鿿]/u);
  assert.doesNotMatch(page, /focuses only on straightforward digital assistance/i);
  assert.doesNotMatch(page, /120 minutes|120m/);
});

test("explains the complete human-reviewed pilot journey", async () => {
  const page = await readFile(pageUrl, "utf8");

  for (const step of [
    "Request submitted",
    "Safety review",
    "Match suggested",
    "People confirm",
    "Help happens",
    "Outcome recorded",
  ]) {
    assert.match(page, new RegExp(step));
  }

  assert.match(page, /Same-day requests are for later that day[\s\S]*scheduled requests are 24 hours to seven days ahead/i);
  assert.match(page, /AI never approves volunteers[\s\S]*contacts anyone/);
});

test("labels usage examples as illustrative rather than real outcomes", async () => {
  const page = await readFile(pageUrl, "utf8");

  for (const useCase of [
    "Understand a confusing screen",
    "Collect a prepaid parcel",
    "Pick up prepaid groceries",
    "Set up an everyday digital service",
  ]) {
    assert.match(page, new RegExp(useCase));
  }

  assert.match(page, /examples of the model, not testimonials/i);
  assert.match(page, /No public outcome metrics are claimed yet/i);
});

test("publishes explainable matching and safety criteria", async () => {
  const page = await readFile(pageUrl, "utf8");

  for (const signal of ["Safety", "Task fit", "Time fit", "Format", "Area"]) {
    assert.match(page, new RegExp(`label: "${signal}"`));
  }

  assert.match(page, /AI never approves volunteers/);
  assert.match(page, /No cash, banking, passwords, medical care/);
  assert.match(page, /Email <a href="mailto:help\.nearbysg@gmail\.com"/);
});

test("provides persistent section navigation with a mobile menu", async () => {
  const page = await readFile(pageUrl, "utf8");
  const styles = await readFile(stylesUrl, "utf8");

  assert.match(page, /className="site-header"/);
  assert.match(page, /className="menu-toggle"/);
  assert.match(page, /aria-expanded=\{menuOpen\}/);
  assert.match(page, /id="site-navigation"/);
  for (const target of ["how-it-works", "ai-assistance", "safety", "join"]) {
    assert.match(page, new RegExp(`href="#${target}"`));
  }
  assert.match(page, /href="\.\/stories\/"/);
  assert.match(styles, /\.site-header\s*\{[\s\S]*position: sticky/);
  assert.match(styles, /\.site-nav\[data-open="true"\][\s\S]*visibility: visible/);
  assert.match(styles, /nav\.site-nav > a/);
});

test("provides a dedicated contact page and prominent brand lockup", async () => {
  const [page, contactPage, contactHtml, styles] = await Promise.all([
    readFile(pageUrl, "utf8"),
    readFile(contactPageUrl, "utf8"),
    readFile(contactHtmlUrl, "utf8"),
    readFile(stylesUrl, "utf8"),
  ]);

  assert.match(page, /href="\.\/contact\/"/);
  assert.match(page, /className="brand-lockup"/);
  assert.match(contactPage, /Let.+s talk\./);
  assert.match(contactPage, /mailto:help\.nearbysg@gmail\.com/);
  assert.match(contactPage, /Community partners/);
  assert.match(contactPage, /Safety or data concern/);
  assert.match(contactHtml, /pages\/contact\.tsx/);
  assert.match(styles, /\.brand-lockup\s*\{[\s\S]*width:/);
});

test("uses a restrained navy, neutral, and warm-accent palette", async () => {
  const styles = await readFile(stylesUrl, "utf8");

  assert.match(styles, /--signal: #c87460/);
  assert.match(styles, /--sage: #efede8/);
  assert.doesNotMatch(styles, /#4f8a6b|#dcaa99|#f1dfbf/i);
});

test("adapts the pilot to familiar Singapore neighbourhood contexts", async () => {
  const [page, contactPage] = await Promise.all([
    readFile(pageUrl, "utf8"),
    readFile(contactPageUrl, "utf8"),
  ]);

  assert.match(page, /Built for Singapore neighbourhoods/i);
  assert.match(page, /Community Clubs, resident networks, schools, libraries/i);
  assert.match(page, /HDB or community space/i);
  assert.match(page, /Tampines · common area/i);
  assert.match(contactPage, /early Singapore pilot/i);
});

test("publishes a clearly disclosed illustrative stories page", async () => {
  const [page, storiesPage, storiesHtml, pagesConfig] = await Promise.all([
    readFile(pageUrl, "utf8"),
    readFile(storiesPageUrl, "utf8"),
    readFile(storiesHtmlUrl, "utf8"),
    readFile(pagesConfigUrl, "utf8"),
  ]);

  assert.match(page, /href="\.\/stories\/"/);
  assert.match(storiesPage, /Illustrative composite scenarios/);
  assert.match(storiesPage, /not real participants or completed Help Nearby cases/i);
  for (const title of [
    "A clearer screen before lunch",
    "A parcel collected on the way home",
    "A small grocery order brought nearby",
    "Patient device setup at the library",
  ]) {
    assert.match(storiesPage, new RegExp(title));
  }
  for (const place of ["Queenstown", "Tampines", "Toa Payoh", "Bedok"]) {
    assert.match(storiesPage, new RegExp(place));
  }
  assert.match(storiesHtml, /pages\/stories\.tsx/);
  assert.match(pagesConfig, /stories: "stories\/index\.html"/);
});
