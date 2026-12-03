# TRAPA API foundation

This folder contains an isolated Cloudflare Workers-compatible API foundation. It is not deployed and is not connected to the public website.

## Routes

- `GET /api/health` — confirms that the API shell is reachable.
- `POST /api/problem-solve` — validates a problem brief. By default it returns `503 AI_NOT_CONFIGURED`.
- Optional local demo mode: when the Worker environment variable `TRAPA_DEMO_MODE` is set to `true`, the endpoint returns a clearly labelled template-based plan. It is not an AI answer, does not call an external provider, and does not provide verified research.

The problem endpoint deliberately does not store, log, forward, or process submitted descriptions with an AI provider. This keeps the scaffold safe until the owner approves a provider, hosting setup, privacy terms, and any costs.

## Demo mode

The mock mode is for testing the request/response shape only. It uses generic prompts and category-specific caution text; it does not verify facts, research local conditions, or estimate real costs. Keep it disabled in production unless deliberately demonstrating the preview to testers.

## Input limits

- `problem`: required, up to 3,000 characters
- `category`: optional, up to 80 characters
- `location`: optional, up to 120 characters
- `constraints`: optional, up to 500 characters
- Request body: up to 12,000 bytes

## Test

Requires Node.js 20 or later:

```sh
npm test
```

## Browser-origin protection

- Browser requests carrying an `Origin` header are rejected unless it exactly matches the `TRAPA_ALLOWED_ORIGIN` Worker environment variable.
- CORS preflight is supported for `/api/problem-solve` only when that exact origin is configured.
- Before deployment, configure `TRAPA_ALLOWED_ORIGIN` to `https://donatusedward132-cmyk.github.io` (the origin only; no repository path). The API is not deployed or connected yet.

## Before deployment

1. Choose and review the hosting account and its terms.
2. Configure a strict allowed-origin policy for the TRAPA website.
3. Add abuse protection and rate limiting.
4. Select an AI provider and review its data handling and costs.
5. Store the provider key as a platform secret, never in source code.
6. Implement response validation and safety checks.
7. Test before connecting the public website.

No provider key, paid service, database, or deployment is configured by this scaffold.


## Optional AI adapter (not active)

The Worker now contains an optional Cloudflare Workers AI adapter using the candidate model `@cf/meta/llama-3.1-8b-instruct-fp8`.

It is deliberately disabled unless both conditions are met:
- the owner explicitly configures `TRAPA_AI_ENABLED=true`; and
- a Cloudflare Workers AI binding is configured as `AI`.

The adapter:
- sends only the validated problem fields to the configured model;
- uses a system instruction to mark unknowns and avoid unsupported research claims;
- adds stronger caution for health, flood, water, structural, electrical and other safety-critical topics;
- caps generated output and does not write prompts or responses to application logs or storage;
- returns a generic error if the provider fails, without exposing provider diagnostics.

**Do not enable this in production yet.** Before enabling it, deploy behind the approved origin, configure an effective rate limit/abuse control, review the model licence and Cloudflare terms, update the public privacy notice to name the provider, and test with synthetic examples. Keep the Cloudflare Free plan and do not configure paid billing without owner approval. The AI feature remains off by default.


## Cloudflare deployment configuration

The file `wrangler.jsonc` defines the Worker entry point and an `AI` binding. The binding is present in configuration, but `TRAPA_AI_ENABLED` is explicitly `false`. The exact CORS allowlist currently includes the GitHub Pages origin and Capacitor's local Android origin (`https://localhost`).

The Worker has **not** been deployed. Before public deployment, configure and test an effective rate limit/abuse control, verify the account's current free-plan limits, and update the public privacy notice to name Cloudflare as an AI processor before enabling AI. Do not add a payment method or upgrade without owner approval.

When the owner has approved the Cloudflare account setup, deployment can be performed from this directory with Wrangler. Keep AI disabled for the first deployment and test only the health route and synthetic data until safeguards and disclosures are complete.
