const MAX_BODY_BYTES = 12_000;

function json(data, status = 200, headers = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
      "x-content-type-options": "nosniff",
      ...headers
    }
  });
}

function validText(value, maxLength, required = false) {
  if (typeof value !== "string") return !required && (value === undefined || value === null);
  const trimmed = value.trim();
  return (!required || trimmed.length > 0) && trimmed.length <= maxLength;
}

function corsHeaders(origin, allowedOrigin) {
  if (!origin || !allowedOrigin || origin !== allowedOrigin) return {};
  return {
    "access-control-allow-origin": allowedOrigin,
    "access-control-allow-methods": "GET, POST, OPTIONS",
    "access-control-allow-headers": "Content-Type",
    "access-control-max-age": "600",
    "vary": "Origin"
  };
}

export default {
  async fetch(request, env = {}) {
    const url = new URL(request.url);
    const origin = request.headers.get("origin");
    const allowedOrigin = env.TRAPA_ALLOWED_ORIGIN;
    const headers = corsHeaders(origin, allowedOrigin);

    // Browser-originated requests are accepted only from the exact configured site.
    if (origin && (!allowedOrigin || origin !== allowedOrigin)) {
      return json({ error: "ORIGIN_NOT_ALLOWED" }, 403);
    }

    if (request.method === "OPTIONS") {
      if (url.pathname !== "/api/problem-solve" || !origin || !headers["access-control-allow-origin"]) {
        return json({ error: "CORS_NOT_CONFIGURED" }, 403);
      }
      return new Response(null, { status: 204, headers });
    }

    if (request.method === "GET" && url.pathname === "/api/health") {
      return json({ service: "TRAPA API", status: "setup_required" }, 200, headers);
    }

    if (url.pathname !== "/api/problem-solve") {
      return json({ error: "NOT_FOUND", message: "This TRAPA API route was not found." }, 404, headers);
    }

    if (request.method !== "POST") {
      return json({ error: "METHOD_NOT_ALLOWED" }, 405, headers);
    }

    const contentType = request.headers.get("content-type") || "";
    if (contentType.split(";")[0].trim().toLowerCase() !== "application/json") {
      return json({ error: "JSON_REQUIRED", message: "Send the problem details as JSON." }, 415, headers);
    }

    const declaredLength = Number(request.headers.get("content-length") || 0);
    if (declaredLength > MAX_BODY_BYTES) {
      return json({ error: "REQUEST_TOO_LARGE" }, 413, headers);
    }

    let raw;
    try {
      raw = await request.text();
    } catch {
      return json({ error: "INVALID_REQUEST" }, 400, headers);
    }

    if (new TextEncoder().encode(raw).byteLength > MAX_BODY_BYTES) {
      return json({ error: "REQUEST_TOO_LARGE" }, 413, headers);
    }

    let input;
    try {
      input = JSON.parse(raw);
    } catch {
      return json({ error: "INVALID_JSON", message: "The request body is not valid JSON." }, 400, headers);
    }

    if (!input || typeof input !== "object" || Array.isArray(input)) {
      return json({ error: "INVALID_INPUT" }, 400, headers);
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
      }, 400, headers);
    }

    // Deliberately no AI provider is connected yet. Do not store, log, or forward
    // submitted problem details until a provider and privacy settings are approved.
    return json({
      error: "AI_NOT_CONFIGURED",
      message: "TRAPA's AI service is not connected yet. Your problem details were not stored or sent to an AI provider."
    }, 503, headers);
  }
};
