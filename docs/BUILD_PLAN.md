# TRAPA — Product and Build Plan

**Vision:** Imagine It. Design It. Build It.

TRAPA helps people turn serious real-world problems into researched, practical, testable solutions. The product should be useful globally, accessible on modest phones and affordable to operate.

## Product principles

- Start with the problem and the people affected, not with a flashy invention.
- Explain uncertainty. Separate verified facts, assumptions, and ideas.
- Prefer affordable, repairable, locally available materials where appropriate.
- Include safety, accessibility, maintenance, and environmental impact in every plan.
- Never present an untested concept as a proven solution.
- Protect users' personal information. Do not ask for sensitive details unless essential.

## First release: AI problem-solving assistant

A user should be able to:

1. Describe a problem in ordinary language and choose a topic or choose “Other”.
2. Add an optional location and constraints such as budget, power, materials, or time.
3. Receive a structured response containing:
   - a plain-language problem definition;
   - people affected and key unknowns;
   - clarifying questions where necessary;
   - possible approaches with trade-offs;
   - a low-cost first test or prototype plan;
   - materials, estimated cost ranges, and maintenance considerations where evidence supports them;
   - safety warnings and when qualified local help is required;
   - sources for factual research when web research is used.
4. Save or copy a problem brief and return to it later.

## Initial topic areas

- Flood safety and preparedness
- Clean water access
- Healthcare access and health information navigation
- Night travel and worker safety
- Home safety
- Energy access
- Agriculture and food systems
- Other real-world problems

## Trust and safety requirements

- For emergencies, direct people to local emergency services and immediate established safety guidance; do not delay urgent action with brainstorming.
- Healthcare features must not diagnose, prescribe, or replace a clinician. They should help users find reliable information and prepare to seek care.
- Water-treatment and engineering suggestions must state testing requirements and limitations; never claim water is safe without appropriate verification.
- Flood, electrical, structural, and machinery plans must include professional review where needed.
- Clearly label AI-generated ideas and uncertainty. Cite sources for researched factual claims.

## Technical stages

### Stage 1 — Public preview (current)

- Responsive web interface, problem categories, and local problem-brief builder.
- GitHub Pages deployment workflow.
- Progressive Web App manifest and basic offline shell.
- The current public preview does **not** yet contain a live AI model, database, accounts, or live research.

### Stage 2 — Useful AI MVP

- Build a small server-side API so any AI provider key remains private and is never shipped in the browser or mobile app.
- Add input validation, rate limits, abuse protection, and clear privacy notices.
- Add structured prompts and output validation for the problem-solving workflow.
- Add source-backed research only after a safe, reliable search integration is selected.
- Test with representative problems across all initial topic areas.
- Keep costs controlled with usage limits and a free/low-cost operating plan. Do not activate paid services without the owner's approval.

### Stage 3 — Accounts and saved work

- Decide whether accounts are needed for the first public release.
- If needed, add secure authentication, user-controlled saved briefs, deletion/export, and minimal data collection.
- Add feedback so users can report inaccurate or unsafe suggestions.

### Stage 4 — Android app and Play Store

- Package the tested web product as an Android app using an appropriate maintained wrapper (evaluate Trusted Web Activity or Capacitor).
- Configure app identity, icons, signing, privacy policy, and store listing.
- Produce and test an Android App Bundle (AAB) on real devices.
- The owner must control the Play Console account, pay any required registration fee, and approve the final release. No purchase or publication should happen without explicit approval.

## Current status and next engineering tasks

- [x] Responsive public preview deployed with GitHub Pages.
- [x] Problem category selection, including an “Other” category.
- [x] Structured local problem-brief generation and copy action.
- [x] Clearly labelled template-based solution-plan preview on the website; it is not AI-generated or verified research.
- [x] PWA service-worker cache refresh strategy so deployed website updates can replace older cached previews.
- [x] PWA manifest, icon, and service-worker foundation.
- [x] Initial public privacy notice linked from the website and included in the offline cache.
- [x] GitHub Pages deployment verified after the repository privacy-history cleanup.
- [x] Secure AI backend design draft added.
- [x] Isolated Cloudflare Workers-compatible API scaffold added; it is not deployed or connected to the public website.
- [x] API input validation, request-size limits, no-store responses, and a clear not-configured response implemented.
- [x] API scaffold tests run successfully in GitHub Actions, including origin-restriction checks.
- [x] Optional Cloudflare Workers AI adapter added behind an explicit owner-controlled disabled-by-default flag; mock tests verify it without sending real data.
- [x] Cloudflare Workers AI candidate reviewed for free allocation and published data-handling commitments; provider is still not activated or deployed.
- [x] Cloudflare Worker configuration added with AI disabled and exact web/Android CORS origins.
- [x] Clearly labelled, local-only mock plan mode added for testing structured response format; it does not call an AI provider or claim researched facts.
- [x] Preliminary hosting/model comparison documented; no provider selected and no account or paid service activated.
- [ ] Select hosting and model only after reviewing terms, privacy, availability, and cost.
- [ ] Add rate limiting, abuse protection, production-grade structured AI output validation, and safety checks before deployment.
- [ ] Add source-backed research and accessibility checks.
- [ ] Connect and test the AI endpoint with the public website.
- [x] Provisional Android application ID set to `com.trapa.app` (owner confirmation required before release).
- [x] Capacitor Android packaging pipeline added; first debug APK built successfully in GitHub Actions.
- [ ] Test the debug APK on a real Android device and confirm app icon, navigation, and behavior.
- [ ] Produce a securely signed Android App Bundle (AAB) for Play Console.

## Monetization preparation

- A responsible monetization plan is documented in `docs/MONETIZATION_PLAN.md`.
- Potential paths include an optional Pro plan, paid organisational workspaces, clearly labelled sponsored challenges, and a vetted expert network.
- No payment provider, price, subscription, or paid service has been activated. Revenue is not guaranteed; validate real demand before spending.

## Decisions requiring owner approval

- Any paid AI/API, hosting, domain, database, or developer-account costs.
- Any collection of personal data or launch of user accounts.
- Any public release that makes claims about safety, health, or engineering outcomes.
- Final Google Play submission and publication.
