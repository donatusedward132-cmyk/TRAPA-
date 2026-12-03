import { test } from "node:test";
import assert from "node:assert/strict";
import app from "../src/index.js";

function request(path, options = {}) {
  return new Request("https://trapa.test" + path, options);
}

test("health endpoint reports setup required", async () => {
  const response = await app.fetch(request("/api/health"));
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), {
    service: "TRAPA API",
    status: "setup_required"
  });
});

test("unknown routes return 404", async () => {
  const response = await app.fetch(request("/unknown"));
  assert.equal(response.status, 404);
});

test("problem endpoint rejects non-POST methods", async () => {
  const response = await app.fetch(request("/api/problem-solve"));
  assert.equal(response.status, 405);
});

test("problem endpoint requires JSON", async () => {
  const response = await app.fetch(request("/api/problem-solve", {
    method: "POST",
    headers: { "content-type": "text/plain" },
    body: "hello"
  }));
  assert.equal(response.status, 415);
});

test("problem endpoint rejects invalid JSON", async () => {
  const response = await app.fetch(request("/api/problem-solve", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: "{"
  }));
  assert.equal(response.status, 400);
});

test("problem endpoint rejects missing problem description", async () => {
  const response = await app.fetch(request("/api/problem-solve", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ category: "Clean water" })
  }));
  assert.equal(response.status, 400);
});

test("valid problem input is not forwarded or stored while AI is unconfigured", async () => {
  const response = await app.fetch(request("/api/problem-solve", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      category: "Clean water",
      problem: "People need reliable access to safe drinking water.",
      location: "Example town",
      constraints: "Low budget"
    })
  }));
  assert.equal(response.status, 503);
  const result = await response.json();
  assert.equal(result.error, "AI_NOT_CONFIGURED");
  assert.match(result.message, /not stored or sent/);
});

test("problem endpoint rejects oversized fields", async () => {
  const response = await app.fetch(request("/api/problem-solve", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ problem: "x".repeat(3_001) })
  }));
  assert.equal(response.status, 400);
});


test("browser preflight is allowed only for the configured TRAPA origin", async () => {
  const response = await app.fetch(request("/api/problem-solve", {
    method: "OPTIONS",
    headers: { origin: "https://trapa.example", "access-control-request-method": "POST" }
  }), { TRAPA_ALLOWED_ORIGIN: "https://trapa.example" });
  assert.equal(response.status, 204);
  assert.equal(response.headers.get("access-control-allow-origin"), "https://trapa.example");
});

test("browser requests from an unapproved origin are rejected", async () => {
  const response = await app.fetch(request("/api/problem-solve", {
    method: "POST",
    headers: {
      origin: "https://untrusted.example",
      "content-type": "application/json"
    },
    body: JSON.stringify({ problem: "Test problem" })
  }), { TRAPA_ALLOWED_ORIGIN: "https://trapa.example" });
  assert.equal(response.status, 403);
  assert.equal((await response.json()).error, "ORIGIN_NOT_ALLOWED");
});
