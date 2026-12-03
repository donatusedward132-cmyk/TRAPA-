# TRAPA — Preliminary AI Provider and Hosting Review

**Review date:** 3 December 2026  
**Status:** Research only. No provider or hosting account has been selected, connected, or paid for.

## Hosting candidate: Cloudflare Workers

Cloudflare documents a Free Workers plan with up to 100,000 requests per day and a 10 ms CPU-time limit per request. Workers also supports encrypted secrets for API keys and tokens.

Potential fit:
- A small server-side endpoint can keep the model key out of the public website and GitHub.
- The existing static website can remain hosted separately while the API is evaluated.
- The free request allowance appears ample for an early test, although actual workload and platform limits must be checked.

Important:
- Free limits can change and requests may fail when limits are exceeded.
- This is not a guarantee that the whole product will be free: model calls, search, storage, domains, or future usage may cost money.
- A strict origin allowlist, rate limits, abuse controls, and spend limits must be designed before public use.

Official references:
- https://developers.cloudflare.com/workers/platform/limits/
- https://developers.cloudflare.com/workers/configuration/secrets/
- https://www.cloudflare.com/plans/

## Model candidate: GroqCloud

Groq documents a Free tier with model-specific rate limits. Its current production-model page lists usage prices for paid Developer-tier models; upgrading to Developer tier requires a valid payment method and usage is billed. Exact available models and limits must be checked in the account at setup time.

Data handling:
- Groq says inference requests are not retained by default.
- It may temporarily log inputs and outputs for reliability troubleshooting or abuse investigation for up to 30 days, unless an eligible zero-data-retention setting is enabled.
- Its services agreement says inputs and outputs are not used to train or fine-tune models unless the customer explicitly permits or instructs it.

Potential fit:
- Worth evaluating for a controlled prototype if a free account and suitable model are available.
- Do not send real user or sensitive information during initial evaluation; use synthetic test problems.
- Before public launch, verify current terms, available privacy controls, rate limits, model suitability, and total cost.

Official references:
- https://console.groq.com/docs/rate-limits
- https://console.groq.com/docs/your-data
- https://console.groq.com/docs/billing-faqs
- https://console.groq.com/docs/models
- https://console.groq.com/docs/legal/services-agreement

## Alternative: Google Gemini API

Google documents a free tier with free input/output tokens for selected models. The pricing page states that content submitted on the free tier is used to improve Google's products; paid-tier content is not used for that purpose.

Potential fit:
- Useful for a low-cost technical comparison.
- The free-tier data-use terms make it less suitable for processing real user problem descriptions without a careful privacy review and clear user notice.

Official reference:
- https://ai.google.dev/gemini-api/docs/pricing

## Preliminary recommendation

For a no-spend technical evaluation, investigate Cloudflare Workers Free plus GroqCloud Free first, using only invented test problems. This is a candidate for testing, not an approved production choice. No real user submissions should be sent until privacy, security, costs, and terms are reviewed and the owner approves.

## Decisions still required

- Confirm the selected hosting provider and create/configure the owner's account if needed.
- Confirm the model provider, model, privacy terms, and current limits.
- Set hard spending controls before any paid usage.
- Approve any payment method or paid upgrade explicitly.
- Approve the public AI launch after safety and reliability testing.
