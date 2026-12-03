# TRAPA Android packaging

## Current approach

TRAPA uses Capacitor to package a local copy of the website inside an Android WebView. This avoids the Digital Asset Links requirement of a Trusted Web Activity on the shared GitHub Pages origin. The website remains separately deployed at the existing GitHub Pages address.

## Build configuration

- Application ID: `com.trapa.app` (provisional; changing it after release would create a different Play Store app).
- Display name: `TRAPA`.
- Capacitor version: `8.6.3`, pinned to a stable release.
- Web assets are copied into `www/` by `scripts/copy-web.mjs`.
- Android project is generated in CI so generated native files do not need to be committed yet.

## Automated preview build

The GitHub Actions workflow `.github/workflows/android-build.yml` can be started manually or runs when relevant app files change. It builds a debug APK and uploads it as a workflow artifact for 14 days.

A debug APK is for installation/testing only. It is **not** a Play Store release package and is not signed with an owner-controlled release key.

## Before Play Store release

1. Confirm the final application ID and app identity with the owner.
2. Create a secure owner-controlled Android signing key. Never commit it or share it in chat.
3. Configure signing credentials as protected GitHub Actions secrets only after the owner approves the setup.
4. Build a release Android App Bundle (AAB) and verify its signature.
5. Test the app on real Android devices and resolve policy and quality issues.
6. Complete Play Console setup, testing, data-safety declarations, and owner approval.

## Current limitations

- No production AI API is connected.
- No release signing key or Play Store AAB exists.
- The app currently packages the existing preview, including its explicitly labelled local demo.
- A successful CI debug build does not mean Google Play will approve the app.
