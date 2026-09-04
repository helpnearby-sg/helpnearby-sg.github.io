import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const pageUrl = new URL("../app/page.tsx", import.meta.url);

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
  assert.match(page, /Parcel or grocery collection/i);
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

  assert.match(page, /Same-day requests are for later[\s\S]*that day[\s\S]*Scheduled requests are submitted 24 hours to seven days[\s\S]*ahead/);
  assert.match(page, /Nothing is dispatched automatically/);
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

  assert.match(page, /These examples show how the[\s\S]*operating model works; they are not testimonials or completed-case[\s\S]*claims/);
  assert.match(page, /no public outcome[\s\S]*metrics have been claimed yet/i);
});

test("publishes explainable matching and safety criteria", async () => {
  const page = await readFile(pageUrl, "utf8");

  for (const signal of ["Safety", "Task fit", "Time fit", "Format", "Area"]) {
    assert.match(page, new RegExp(`label: "${signal}"`));
  }

  assert.match(page, /AI never approves volunteers/);
  assert.match(page, /No cash handling, banking, passwords, medication, medical care/);
  assert.match(page, /Email <a href="mailto:help\.nearbysg@gmail\.com"/);
});
