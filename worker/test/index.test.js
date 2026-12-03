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
  assert.match(result.message, /not sent to an AI provider/);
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


test("demo mode returns a clearly labelled structured template plan", async () => {
  const response = await app.fetch(request("/api/problem-solve", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      category: "Clean water",
      problem: "A community needs more reliable access to drinking water.",
      location: "Example town",
      constraints: "Low budget"
    })
  }), { TRAPA_DEMO_MODE: "true" });

  assert.equal(response.status, 200);
  const result = await response.json();
  assert.equal(result.mode, "mock_demo");
  assert.match(result.notice, /not an AI-generated answer/);
  assert.match(result.problem_definition, /community needs more reliable access/);
  assert.ok(Array.isArray(result.possible_approaches));
  assert.match(result.safety_and_review, /Do not assume water is safe/);
  assert.match(result.evidence, /No external research sources/);
});

test("demo mode does not claim to provide researched cost estimates", async () => {
  const response = await app.fetch(request("/api/problem-solve", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ problem: "A local transport problem" })
  }), { TRAPA_DEMO_MODE: "true" });
  const result = await response.json();
  assert.match(result.materials_and_cost, /Not estimated/);
  assert.equal(result.mode, "mock_demo");
});


test("AI stays disabled unless the owner explicitly enables it", async () => {
  let called = false;
  const response = await app.fetch(request("/api/problem-solve", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ problem: "A community needs safer night travel." })
  }), {
    AI: { run: async () => { called = true; return { response: "Should not run" }; } }
  });

  assert.equal(response.status, 503);
  assert.equal(called, false);
  assert.equal((await response.json()).error, "AI_NOT_CONFIGURED");
});

test("enabled AI uses the private Worker binding and returns a labelled answer", async () => {
  let received;
  const response = await app.fetch(request("/api/problem-solve", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      category: "Night safety",
      problem: "Workers need a safer way to travel after dark.",
      location: "Example town",
      constraints: "Low budget"
    })
  }), {
    TRAPA_AI_ENABLED: "true",
    AI: {
      run: async (model, input) => {
        received = { model, input };
        return { response: "Problem understanding: safer routes and better lighting need local assessment." };
      }
    }
  });

  assert.equal(response.status, 200);
  assert.equal(received.model, "@cf/meta/llama-3.1-8b-instruct-fp8");
  assert.match(received.input.messages[1].content, /Workers need a safer way/);
  const result = await response.json();
  assert.equal(result.mode, "ai");
  assert.equal(result.stored, false);
  assert.match(result.notice, /AI-generated starting guidance/);
  assert.match(result.answer, /local assessment/);
});

test("AI provider errors are returned without leaking provider details", async () => {
  const response = await app.fetch(request("/api/problem-solve", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ problem: "A sample community problem." })
  }), {
    TRAPA_AI_ENABLED: "true",
    AI: { run: async () => { throw new Error("secret provider diagnostic"); } }
  });

  assert.equal(response.status, 502);
  const result = await response.json();
  assert.equal(result.error, "AI_TEMPORARILY_UNAVAILABLE");
  assert.doesNotMatch(JSON.stringify(result), /secret provider diagnostic/);
});


test("CORS accepts only the exact configured website and Android origins", async () => {
  const allowed = await app.fetch(request("/api/problem-solve", {
    method: "OPTIONS",
    headers: { origin: "https://localhost", "access-control-request-method": "POST" }
  }), { TRAPA_ALLOWED_ORIGINS: "https://donatusedward132-cmyk.github.io,https://localhost" });
  assert.equal(allowed.status, 204);
  assert.equal(allowed.headers.get("access-control-allow-origin"), "https://localhost");

  const rejected = await app.fetch(request("/api/problem-solve", {
    method: "OPTIONS",
    headers: { origin: "https://evil.example", "access-control-request-method": "POST" }
  }), { TRAPA_ALLOWED_ORIGINS: "https://donatusedward132-cmyk.github.io,https://localhost" });
  assert.equal(rejected.status, 403);
});
