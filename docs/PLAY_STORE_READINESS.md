# TRAPA — Google Play release checklist

**Status:** Preparation only. TRAPA is not yet packaged or submitted to Google Play.

## Product and Android build
- [ ] Confirm the permanent Android application ID/package name before the first release.
- [ ] Choose the Android packaging approach (maintained Trusted Web Activity or Capacitor) after checking compatibility with the current PWA.
- [ ] Produce a signed Android App Bundle (AAB); keep signing credentials private and backed up securely.
- [ ] Test install, launch, navigation, offline behavior, updates, external links, accessibility, and common Android screen sizes.
- [ ] Test the real AI workflow, failure states, safety messaging, privacy behavior, and usage limits before release.
- [ ] Provide a working support/contact route and public privacy policy.

## Play Console setup
- [ ] Owner creates and controls the Google Play developer account.
- [ ] Owner completes any required identity, contact, and account verification.
- [ ] Complete store listing: app name, short/full descriptions, icon, screenshots, category, contact details, and age/content declarations.
- [ ] Complete the Data safety form truthfully based on the actual production build and every SDK/provider used.
- [ ] Complete app access, ads, target audience, content rating, and other policy declarations as applicable.
- [ ] Upload the AAB and resolve all Play Console warnings before release.

## Testing and production access
- Internal testing can be used first to check installation and basic behavior.
- Google states that personal developer accounts created after 13 November 2023 must run a closed test with at least 12 testers opted in continuously for at least 14 days before applying for production access. Confirm the requirement shown in the owner's Play Console account.
- After the closed test, the owner applies for production access and answers Google's questions about testing and readiness.
- Google says production-access review usually takes seven days or less, but can take longer. Approval is not guaranteed.

## Owner-controlled actions
- Do not pay for a developer account, hosting, AI usage, domain, or other service without the owner's explicit approval.
- Do not ask the owner to share passwords, recovery codes, or one-time verification codes in chat.
- The owner must personally complete account verification and approve the final public release.

## Current blockers
- Real AI provider and hosting have not been selected or activated.
- API scaffold is not deployed or connected to the public website.
- No Android package or signed AAB exists yet.
- Permanent Android application ID has not been confirmed.
- Developer account eligibility, account type, and Play Console testing requirements must be checked in the owner's Play Console.
