# My AI Assistant — Starter v1

A mobile-first Progressive Web App (PWA). No build tools, package installs, API keys, or paid services are required for this starter.

## What works now
- Mobile-friendly dashboard and navigation
- Email, WhatsApp, follow-up, thank-you, meeting and custom message templates
- Editable generated drafts
- Copy draft, open email composer, open WhatsApp with a prefilled message
- Save, reopen and delete drafts (stored in this browser/device)
- Links to selected AI news sources and communities
- PWA manifest and offline app-shell caching

## Important limitations
This first version uses local templates, not a generative AI model. News links open their original platforms; the app does not automatically read private LinkedIn, X or Reddit feeds. Drafts are local to the device and are not synced. This is a prototype, not yet ready for a public multi-user launch.

## Run on your computer
1. Extract the ZIP.
2. Open a terminal in this folder.
3. Run `python -m http.server 8000`
4. Open `http://localhost:8000` in your browser.

You can also use VS Code Live Server. A service worker/PWA needs HTTPS or localhost.

## Free public deployment with GitHub Pages
1. Create a GitHub account and a new public repository named `my-ai-assistant`.
2. Upload all files in this folder to the repository root (not the ZIP file).
3. Open repository **Settings → Pages**.
4. Under Build and deployment, choose **Deploy from a branch**, select `main` and `/ (root)`, then Save.
5. Wait for GitHub Pages to publish. Open the provided HTTPS URL on Android Chrome.
6. In Chrome, use menu → **Add to Home screen** or **Install app**.

If the app is published under a repository subpath, the relative file paths in this starter are already suitable.

## Before a real public launch
Add a secure backend for AI calls. Never put an AI provider secret key in `app.js`, HTML, or any public repository. Add authentication, per-user data isolation, rate limits, abuse prevention, privacy policy, terms, consent, error logging and backups. Review platform API terms before connecting LinkedIn, X, Reddit, Gmail or WhatsApp. Public deployment of this starter does not automatically make those integrations available.

## Suggested next development stage
1. Add a secure server-side AI endpoint (for example, a small serverless function).
2. Add sign-in and a database with per-user access rules.
3. Add permitted RSS ingestion and scheduled summaries.
4. Add official integrations only where access and pricing allow.
5. Test on Android and with multiple users before public promotion.
