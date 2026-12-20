# Contributing to Sahay

Thanks for considering a contribution.

## Before you start

Sahay is a front-end prototype, not a government service. Keep that boundary clear in code, labels and documentation. Do not add claims of real filing, official routing, identity verification or secure storage unless the relevant integrations actually exist and have been reviewed.

## Local setup

No package installation is needed. Serve the repository with:

```bash
python3 -m http.server 8080
```

Open `http://localhost:8080` and run the checks:

```bash
node tools/check.mjs
```

## Contribution guidelines

- Keep the project dependency-free unless a dependency provides a clear benefit.
- Preserve keyboard access, visible focus, semantic markup and reduced-motion support.
- Validate user input at the UI and service layers.
- Never store real government identifiers or sensitive personal information in examples or screenshots.
- Keep browser-only, simulated and backend-backed behaviours explicitly distinguished.
- Add a manual test note for any new interaction or browser API.

For larger changes, open an issue first to discuss scope and expected behaviour.
