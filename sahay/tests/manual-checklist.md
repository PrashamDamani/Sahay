# Manual browser test checklist

Run these checks at `http://localhost:8080` after starting the local server.

- [ ] The page loads without console errors and the responsive layout works at desktop and mobile widths.
- [ ] Switch between all tabs; use Left/Right arrows, Home and End while focused on the tab list.
- [ ] Toggle light/dark theme and lite mode; reload and confirm the choices persist.
- [ ] Change language to Hindi and back to English; confirm the navigation updates and page direction remains correct.
- [ ] Join the queue, add simulated traffic and open a second tab in the same browser profile; confirm the count and position update.
- [ ] Reset the queue and confirm the browser prompt appears.
- [ ] Open the demo form. Try submitting it empty, with an invalid PAN, and with deductions greater than gross income; each attempt should be blocked with validation feedback.
- [ ] Enter fictional sample data, wait for the saved indicator, refresh, and confirm the draft remains. Save it and confirm the displayed reference begins with `DEMO-`.
- [ ] Add a grievance with a description of at least 10 characters. Confirm the sample route and timeline appear; mark it resolved.
- [ ] Open an organization workspace and save a fictional citizen record. Confirm it appears in the workspace list and dashboard.
- [ ] Enable notifications if supported; confirm an in-app item appears after a demo event.
- [ ] Export a JSON backup, clear local data in a clean test profile, then import the backup and verify the records return.
- [ ] On `localhost` or HTTPS, confirm the service worker installs and that the app shell loads after the network is disabled once cached.
