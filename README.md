# AgentOS Loop 03 Maintenance Board

Static single-page facilities maintenance triage board for reviewing seeded work orders. The V1 scope is intentionally limited to browser-only triage behavior: scan urgent tickets, filter the queue, search ticket context, inspect safety and next-action details, and reset to the default view.

## Implemented Static Scope

- Plain static app with no framework, package install, build step, backend, database, or external service.
- Seeded work-order data lives in memory in `app.js` and resets on page refresh.
- Urgency-first sort ranks priority first, then due time, then downtime risk.
- Combined filters for status, priority, location, and asset type.
- Text search across ticket id, title, status, priority, location, asset, due time, owner, downtime risk, summary, searchable context, safety notes, and next action.
- Summary counters for visible tickets, critical tickets, high downtime risk, and waiting tickets.
- Selectable work-order cards with a detail panel showing status, location, asset, due time, owner, downtime risk, safety notes, and next action.
- Empty state with a clear-filters action when no records match.
- Responsive layout and visible keyboard focus styling for interactive controls.

## File List

- `index.html` - Semantic app shell, header, summary counters, filter controls, work-order list region, empty state, and detail panel.
- `styles.css` - Responsive facilities-operations UI styling, compact cards, priority/status treatments, focus states, and mobile breakpoints.
- `app.js` - Seeded work orders, filter option setup, urgency sort, combined filter/search logic, list rendering, detail rendering, selection state, counts, empty state, and reset behavior.
- `brain/prd.md` - Product intent, user stories, acceptance criteria, and V1 non-goals.
- `brain/architecture.md` - Static architecture, data model, execution flow, boundaries, and risks.
- `brain/roadmap.md` - Now/next/later release plan.
- `brain/backlog.md` - Batch backlog and verification expectations.

## Primary Workflow

1. Open `index.html` in a browser.
2. Review the default urgency-sorted work-order queue and summary counters.
3. Use status, priority, location, and asset filters to narrow the visible work orders.
4. Use search to find a ticket by operational text such as owner, asset, location, safety note, or next action.
5. Select a work-order card to inspect the detail panel.
6. Review safety notes, downtime risk, owner, due time, and next action before deciding what to triage.
7. Use Reset or the empty-state clear action to return to the default board.

## Manual Verification Checklist

- Opened `index.html` and confirmed it includes `lang`, viewport metadata, `main`, `h1`, `app.js`, and `styles.css`.
- Confirmed `app.js` contains unique realistic seed work orders with id, status, priority, location, asset type, due time, owner, downtime risk, summary, safety notes, next action, and searchable text.
- Confirmed filters are available for status, priority, location, and asset type.
- Confirmed search and filters are combined in `getFilteredOrders()`.
- Confirmed Reset clears all filters/search, clears selected state, rerenders the default queue, and returns focus to search.
- Confirmed no-match searches show an empty state with a clear-filters button.
- Confirmed selecting a card updates the detail panel and card `aria-pressed` state.
- Confirmed CSS includes visible `:focus-visible` styling and responsive `@media` rules.
- Confirmed V1 content does not claim login, persistence, dispatch, maps, notifications, CMMS sync, analytics, export, routing, or other integrations.

## Known V1 Limitations

- No login, user accounts, roles, or authentication.
- No persistence; all filter, search, and selected-ticket state is lost on refresh.
- No backend API, database, CMMS synchronization, analytics, export, or audit history.
- No map, floor-plan, routing, live dispatch, notification, or assignment-update workflow.
- No editing of work orders, owners, statuses, due times, safety notes, or next actions.
- Due times are static display values, not live SLA timers.
- Seed data is representative review data and is not a source of record.

## Deferred Backlog Items

- Improve seed-data variety after review if additional statuses, owners, asset types, or safety scenarios are needed.
- Add accessibility hardening such as richer result announcements or clearer selected-card narration if reviewer testing shows gaps.
- Consider local-only assignment editing only if triage simulation requires it, while clearly keeping it non-persistent.
- Add export of the currently filtered list only after the static board proves useful.
- Evaluate live CMMS, dispatch, notifications, map/floor-plan context, SLA tracking, authenticated accounts, and persistent state only after a separate architecture decision defines source of truth, security, data freshness, ownership, and failure handling.
