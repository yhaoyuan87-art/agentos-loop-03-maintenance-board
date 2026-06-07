# Roadmap

## Now
Build the static V1 maintenance board using index.html, styles.css, and app.js. Include realistic seeded work orders, urgency-first sorting, combined filters, text search, reset behavior, empty state, and a detail panel with safety notes and next action. Review gate: a user can complete the primary workflow from initial scan through filtering, searching, inspecting details, and reset without backend assumptions or broken controls.

## Next
Improve operational usefulness after V1 review. Candidate enhancements include editable owner or assignment fields, export of the currently filtered list, richer status language, saved local-only filter presets, and better mobile detail navigation if reviewers find the first layout too dense. Review gate: confirm that any added interaction still works without login or backend persistence, or explicitly promote the product beyond static MVP scope.

## Later
Evaluate live integrations only after the static workflow proves valuable. Later milestones may include CMMS synchronization, authenticated team accounts, dispatch updates, notifications, map or floor-plan context, SLA tracking, audit history, and persistent work-order state. Review gate: define the source of truth, integration ownership, data freshness requirements, security model, and failure behavior before adding backend dependencies.

## Release Criteria
The first release is acceptable when the board loads from static files, shows realistic operational data, supports combined filtering and search, preserves responsive usability, exposes visible keyboard focus, provides an empty state, and includes README review evidence. It should be rejected if it resembles a marketing landing page, hides safety notes, omits reset behavior, uses script.js for a new static project, or includes fake controls for unavailable integrations.