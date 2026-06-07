# Architecture

## Overview
AgentOS Loop 03 Maintenance Board is a static single-page web app for facilities work-order triage. The implementation should be deliberately simple: plain HTML for structure, CSS for dense responsive layout, and vanilla JavaScript for seeded data rendering, filtering, searching, sorting, selection, and reset behavior. There is no build system, package dependency, backend service, database, authentication, or external integration in V1.

## Stack Recommendation
Use index.html, styles.css, and app.js at the repository root unless existing project conventions require another static layout. HTML should contain semantic landmarks, filter controls, board containers, detail panel regions, and accessible labels. CSS should use grid and flex layouts, restrained operational colors, compact spacing, visible focus states, and responsive breakpoints. JavaScript should keep the work-order seed array in memory and derive filtered render state from current controls.

## Data Model
The core object is WorkOrder. Fields are id, title or summary, status, priority, location, assetType, dueTime, safetyNotes, nextAction, owner, downtimeRisk, and searchableText. Optional display-only fields may include createdBy, zone, or estimatedImpact only if they improve realism without expanding scope. Status values should support triage states such as New, In Progress, Waiting, and Scheduled. Priority values should support Critical, High, Medium, and Low. Downtime risk should be comparable, for example High, Medium, Low, or a short operational phrase.

## Execution Flow
On page load, app.js initializes the seeded work-order array, builds unique filter option lists, applies the default urgency sort, renders summary counts, renders the board list, and opens either the first urgent item or an empty detail prompt. When a user changes a filter or search input, the app recomputes visible work orders using all active criteria, applies the same sort, renders matching cards, updates counts, and shows an empty state if no records match. When a user selects a card, the detail panel updates with the selected work order, including safety notes and next action. Reset clears controls and returns to the default sorted board.

## Integrations
V1 has no external integrations. There is no CMMS API, map provider, identity provider, notification service, persistence layer, analytics SDK, or export service. Future integrations should be isolated behind data-loading and action modules if the app evolves beyond static files, but V1 should not include fake integration abstractions that add maintenance cost.

## System Boundaries
The browser is the only runtime. All data is static and in memory. User actions affect only the current page session and are lost on refresh. The board is a reviewable MVP, not a source of record. Assignment editing, dispatch updates, saved state, and backend synchronization are explicitly outside the V1 boundary.

## Risks
The main product risk is that a static board can look polished without being useful for actual triage. This is mitigated by realistic seed data, operational sorting, dense ticket cards, and detail content that includes safety and next action. The main technical risk is overbuilding with framework patterns or fake backend seams. This is mitigated by keeping implementation to three static files and simple pure rendering functions. Accessibility risk is present if compact UI reduces keyboard usability, so focus states and semantic controls are required acceptance criteria.