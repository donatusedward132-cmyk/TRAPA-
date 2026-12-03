const MAX_BODY_BYTES = 12_000;

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
      "x-content-type-options": "nosniff"
    }
  });
}

function validText(value, maxLength, required = false) {
  if (typeof value !== "string") return !required && (value === undefined || value === null);
  const trimmed = value.trim();
  return (!required || trimmed.length > 0) && trimmed.length <= maxLength;
}

export default {
  async fetch(request) {
    const url = new URL(request.url);

    if (request.method === "GET" && url.pathname === "/api/health") {
      return json({ service: "TRAPA API", status: "setup_required" });
    }

    if (url.pathname !== "/api/problem-solve") {
      return json({ error: "NOT_FOUND", message: "This TRAPA API route was not found." }, 404);
    }

    if (request.method !== "POST") {
      return json({ error: "METHOD_NOT_ALLOWED" }, 405);
    }

    if (!request.headers.get("content-type")?.toLowerCase().includes("application/json")) {
      return json({ error: "JSON_REQUIRED", message: "Send the problem details as JSON." }, 415);
    }

    const declaredLength = Number(request.headers.get("content-length") || 0);
    if (declaredLength > MAX_BODY_BYTES) {
      return json({ error: "REQUEST_TOO_LARGE" }, 413);
    }

    let raw;
    try {
      raw = await request.text();
    } catch {
      return json({ error: "INVALID_REQUEST" }, 400);
    }

    if (new TextEncoder().encode(raw).byteLength > MAX_BODY_BYTES) {
      return json({ error: "REQUEST_TOO_LARGE" }, 413);
    }

    let input;
    try {
      input = JSON.parse(raw);
    } catch {
      return json({ error: "INVALID_JSON", message: "The request body is not valid JSON." }, 400);
    }

    if (!input || typeof input !== "object" || Array.isArray(input)) {
      return json({ error: "INVALID_INPUT" }, 400);
    }

    const valid =
      validText(input.problem, 3_000, true) &&
      validText(input.category, 80) &&
      validText(input.location, 120) &&
      validText(input.constraints, 500);

    if (!valid) {
      return json({
        error: "INVALID_INPUT",
        message: "Check that the problem is provided and each field is within its length limit."
      }, 400);
    }

    // Deliberately no AI provider is connected yet. Do not store, log, or forward
    // submitted problem details until a provider and privacy settings are approved.
    return json({
      error: "AI_NOT_CONFIGURED",
      message: "TRAPA's AI service is not connected yet. Your problem details were not stored or sent to an AI provider."
    }, 503);
  }
};
