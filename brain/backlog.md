# Backlog

## Batch 1 - Static MVP Foundation
HIGH: Create index.html with semantic app shell, filter controls, work-order list region, detail panel region, summary counters, and empty-state container. Verification requires opening the file and confirming all primary workflow elements exist without a framework or build step.

HIGH: Create styles.css for a dense facilities-operations interface with responsive layout, compact ticket cards, priority/status treatments, readable detail panel, and visible keyboard focus states. Verification requires checking desktop and narrow viewport behavior for overlap, spacing, and focus visibility.

HIGH: Create app.js with realistic seeded work orders, urgency-first sorting, combined filter/search logic, card rendering, detail rendering, reset behavior, and empty-state handling. Verification requires exercising every filter, search, card selection, and reset path in the browser.

MEDIUM: Update README.md with review evidence describing static scope, implemented workflow, manual verification steps, known limitations, and deferred features. Verification requires README content to match the actual files and not claim persistence, integrations, or live dispatch.

## Batch 2 - Review Hardening
MEDIUM: Tune seeded data variety so work orders cover multiple statuses, priorities, locations, asset types, owners, downtime risks, safety notes, and next actions. Verification requires each filter to have meaningful options and at least one realistic matching result.

MEDIUM: Improve accessibility details such as label associations, aria-live or status messaging for result counts where appropriate, and keyboard navigation clarity for selected work orders. Verification requires tabbing through the interface and confirming the selected item and detail region remain understandable.

## Batch 3 - Deferred Enhancements
LOW: Add local-only assignment editing after V1 if reviewers decide owner changes are necessary for triage simulation. Verification would require edits to update the visible card and detail panel while clearly remaining non-persistent.

LOW: Add export of the currently filtered work-order list after the static board proves useful. Verification would require exported content to match active filters and avoid implying CMMS synchronization.

LOW: Evaluate live CMMS or dispatch integrations only after product review confirms the static triage workflow is worth operationalizing. Verification would require a separate architecture decision record covering source of truth, auth, failure handling, and data freshness.