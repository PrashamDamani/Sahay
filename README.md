# Sahay — सहाय

**A lightweight, offline-first prototype for more resilient citizen-service workflows.**

Sahay explores a simple idea: when public-service portals are busy or difficult to use, people need clearer feedback, persistent drafts and a way to understand what happens next. This project turns that idea into a small browser-based prototype using plain HTML, CSS and JavaScript.

> **Important:** Sahay is an independent portfolio project. It is not affiliated with any government department, does not connect to Income Tax, Aadhaar, CPGRAMS or other government systems, and cannot submit real applications or grievances. Use fictional data only.

## Preview

Open `index.html` in a modern browser to explore the interface. For the service worker and installable-app behaviour, run it from `localhost` or an HTTPS host.

## Run locally

No npm install, build process, database or API key is required.

**Windows**

```powershell
py -m http.server 8080
```

**macOS / Linux**

```bash
python3 -m http.server 8080
```

Then visit [http://localhost:8080](http://localhost:8080).

You can also double-click `index.html`. The main interface works from a local file, but browsers only allow service workers and some notification features on secure origins such as `localhost` or HTTPS.

## What you can try

- **Waiting room:** join a local queue, watch your position and estimated wait, add simulated traffic, and observe the capacity indicator. Open another tab in the same browser profile to see the state update.
- **Progressive-save form:** edit a sample income-tax-style form. A draft is saved to this browser profile; submission creates a clearly labelled local demo record and reference.
- **Grievance workflow:** add a sample issue, view a suggested support route and follow an illustrative status timeline. You can mark a sample case resolved or observe the demo escalation timer.
- **Activity dashboard:** view local queue, sample-record and grievance counts, plus lightweight canvas charts.
- **Organization workspace:** create a local workspace label and save sample records on behalf of fictional citizens. This is not account authentication.
- **Accessibility options:** keyboard-operable tabs, visible focus, semantic labels, reduced-motion-friendly styling, light/dark themes, a compact mode, read-aloud and browser voice input where supported.
- **Language options:** 13 interface choices are included. English and Hindi have broad translations; the other languages currently cover selected navigation and core actions, with English fallback elsewhere.
- **Local notifications:** use the browser Notification API when supported and permitted, with an in-app inbox as the fallback. There is no remote push service.
- **Backup and restore:** export local Sahay data as JSON, import a compatible backup, or clear the demo data from the current browser profile.
- **Installable shell:** a web app manifest and service worker provide app-shell caching on `localhost` or HTTPS after the first successful load.

## What is simulated — and what is not

| Area | Prototype behaviour | Not included |
| --- | --- | --- |
| Queue | One browser profile, local storage and same-browser tab sync | Multi-user queue server, distributed locking, production capacity management |
| Form | Local draft and local demo reference | Tax calculation, electronic filing, acknowledgement from a government service |
| Grievance | Suggested category mapping, timed sample stages and demo escalation | Official department routing, real SLA tracking, CPGRAMS integration |
| Organization | Browser-local workspace label and sample records | Login, roles, identity verification or organization permissions |
| Notifications | In-app inbox and optional browser notifications | Server push, SMS, email or WhatsApp delivery |
| Languages | English/Hindi coverage plus selected translated labels in other languages | Complete professional translations for every screen |
| Data | Browser `localStorage` with JSON export/import | Encryption, cloud backup, cross-device sync or a secure records system |

The queue is shared only among tabs using the same browser storage context. It is not shared between different devices or different browser profiles. Browser storage is not encrypted by this app. Do not enter real PANs, financial details, Aadhaar numbers, passwords or other sensitive personal information.

## Project structure

```text
sahay/
├── index.html              App markup and accessible page structure
├── favicon.svg / .ico      Browser tab icons
├── manifest.json           Installable web app metadata
├── sw.js                   Static app-shell service worker
├── css/
│   └── style.css           Responsive design system and themes
├── icons/
│   ├── icon.svg            Source brand mark
│   ├── icon-192.png        PWA icon
│   ├── icon-512.png        PWA icon
│   └── apple-touch-icon.png
├── js/
│   ├── store.js            Browser-local persistence and tab sync
│   ├── i18n.js             Translation dictionaries and language control
│   ├── queue.js            Demo waiting-room state machine
│   ├── filing.js           Draft and sample-record validation
│   ├── grievance.js        Sample grievance lifecycle
│   ├── notify.js           Browser and in-app notifications
│   ├── voice.js            Browser speech API wrapper
│   ├── orgs.js             Local organization workspaces
│   └── main.js             UI wiring and rendering
├── tools/
│   └── check.mjs           Dependency-free project checks
└── tests/
    └── manual-checklist.md Browser smoke-test checklist
```

## Checks

With Node.js installed, run the built-in checks from the project folder:

```bash
node tools/check.mjs
node tests/core.test.mjs
```

The script checks JavaScript syntax, local asset references, duplicate HTML IDs and service-worker cache paths. It does not replace testing in the target browsers.

## Browser notes

- A current Chromium-based browser is recommended for the broadest support for the speech and notification APIs.
- Voice input is browser-dependent and may rely on browser-vendor speech services. Avoid speaking or entering sensitive information.
- Notifications require an explicit browser permission and may be restricted by the operating system.
- Offline app-shell caching requires `localhost` or HTTPS and at least one successful initial load.
- Private browsing, strict storage settings and browser cleanup policies may prevent local data from persisting.

## Roadmap

- Add a real backend with authenticated users, server-side queue coordination and auditable case state.
- Add proper role-based access for assisted-service organizations.
- Complete and professionally review all language translations.
- Add automated browser tests and accessibility audits.
- Integrate external public-service systems only through documented, authorized APIs and with explicit privacy/security review.

## License

Released under the [MIT License](LICENSE).
