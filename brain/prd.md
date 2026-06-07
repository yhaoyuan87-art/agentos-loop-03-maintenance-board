# PRD

## Problem
Small facilities teams often triage maintenance requests from scattered notes, emails, calls, and informal handoffs. Under time pressure, they need to identify which work orders are urgent, where the issue is, what asset is affected, whether there are safety concerns, who owns the work, and what should happen next. AgentOS Loop 03 Maintenance Board provides a static single-page maintenance triage board that makes realistic seeded work orders scannable and inspectable without pretending to be a full CMMS or dispatch platform.

## Target Users
Primary users are small facilities technicians, coordinators, and site supervisors responsible for daily work-order triage across rooms, building zones, shared equipment, and service areas. They need a dense operational interface that supports quick comparison rather than a marketing-style dashboard. Secondary users are product reviewers and implementers validating whether the first workflow captures enough facilities context before investing in persistence, integrations, or live dispatch.

## Goals
V1 must let users scan a realistic list of seeded work orders, identify urgent items quickly, filter by status, priority, location, and asset type, search ticket text, inspect a detail panel, review safety notes and next action, and reset the board to its default triage view. The default ordering should support urgency by sorting priority first, then due time, then downtime risk. The UI should be responsive, keyboard-accessible, visually dense, and clearly operational.

## Non-goals
V1 will not include login, user accounts, persistence, backend APIs, maps, notifications, routing, live dispatch, CMMS integration, assignment editing, export, analytics, or saved filter views. The app should not include fake disabled integrations or controls that imply unavailable backend behavior. It should not use a framework or build step.

## User Stories
As a facilities coordinator, I want to open the board and immediately see the highest-risk work orders first so I can decide what needs attention now. As a technician, I want to filter by location and asset type so I can group nearby work before walking the site. As a supervisor, I want to search ticket descriptions and owners so I can find a specific issue from a phone call or shift note. As any team member, I want to open a detail panel with safety notes, downtime risk, due time, owner, and next action so I can act without guessing.

## Acceptance Criteria
The MVP uses index.html, styles.css, and app.js unless an existing repository convention says otherwise. The board renders realistic seeded work orders with id, status, priority, location, asset type, due time, safety notes, next action, owner, downtime risk, and searchable descriptive text. Filters for status, priority, location, and asset type can be combined with search. Reset clears all filters and search. An empty state appears when no tickets match. Selecting a work order opens a detail panel. Keyboard focus styling is visible on interactive controls. The layout remains usable on desktop and mobile widths. README review evidence documents what was built and how it was verified.

## Open Assumptions
Seeded data is sufficient for V1 validation if it is realistic and varied. Priority language should use facilities-friendly labels such as Critical, High, Medium, and Low. Due time may be stored as human-readable static values rather than computed live timestamps. Downtime risk should be visible enough to influence triage but should not replace priority. The default board state should show all work orders sorted by operational urgency.