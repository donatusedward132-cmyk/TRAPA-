# TRAPA — Secure AI Backend Design (Draft)

**Status:** Backend scaffold and automated checks are in the repository. No AI provider, hosting service, paid plan, API key, or user-data store has been selected or activated.

## Goal

Add an AI problem-solving endpoint to the existing TRAPA website without exposing provider credentials in browser code or the public GitHub repository.

## Proposed first version

Keep the existing static website. Add one small server-side endpoint:

- `POST /api/problem-solve`
- Accept a topic, problem description, and optional location and constraints.
- Validate and limit input length before sending anything to an AI provider.
- Call the selected model through a server-only provider adapter.
- Validate the response against a fixed JSON structure.
- Return the structured result to the website.
- Do not store prompts or answers by default in the first version.

The endpoint path is a design target; it is not implemented yet.

## Response structure

The first AI response should contain:

1. **Problem definition** — a concise restatement, without inventing facts.
2. **Who may be affected** — clearly marked as likely or unknown when not supplied.
3. **Important unknowns** — questions needed before proposing a design.
4. **Possible approaches** — several options with benefits, limitations, and trade-offs.
5. **Low-cost first test** — a small, reversible way to learn more.
6. **Materials and cost** — only when there is a reasonable basis; otherwise state what must be priced locally.
7. **Safety and expert review** — relevant warnings and when qualified local help is necessary.
8. **Evidence** — sources only when an actual research integration has supplied them; never fabricate citations.

## Security and privacy rules

- Provider API keys must exist only as server-side environment secrets.
- Never put keys in HTML, JavaScript, the PWA manifest, GitHub commits, or Android app files.
- Do not ask users for passwords, identity numbers, or unnecessary personal information.
- Do not save user problem descriptions in the first version unless a later feature explicitly requires it and the owner approves.
- Apply request-size limits, strict configured-origin checks, rate limits, abuse protection, and safe error messages.
- Do not log full user prompts or sensitive content by default.
- Keep provider calls behind a replaceable adapter so TRAPA is not locked to one vendor.
- Do not enable a paid service until the owner has reviewed and approved the provider, expected costs, and limits.

## Safety behavior

- Emergency situations should show immediate local emergency guidance rather than delay with invention brainstorming.
- Healthcare responses must not diagnose, prescribe, or replace a clinician.
- Water safety must not be guaranteed without appropriate testing.
- Flood, electrical, structural, and machinery concepts must be labelled as unverified and require qualified review where appropriate.
- Separate supplied facts, assumptions, and AI-generated ideas.

## Build sequence

1. Compare hosting options that can run a small server-side function and keep secrets private.
2. Compare model providers, free allowances, pricing, data handling, and regional availability.
3. Present the recommended option and expected monthly cost (including a zero-cost test path if feasible) for owner approval.
4. Implement the endpoint with a mock provider first, so the request/response flow can be tested without spending money. The scaffold now includes exact-origin browser restrictions and automated checks.
5. Add the real provider only after explicit approval and secure secret configuration.
6. Test ordinary problems, ambiguous inputs, unsafe requests, oversized requests, and provider failures.
7. Connect the website UI to the endpoint and clearly label AI-generated content.

## Not included in this draft

- No live AI connection.
- No API keys or credentials.
- No database or accounts.
- No web research integration.
- No payment or paid hosting activation.
- No claim that TRAPA is already an AI-powered service.
