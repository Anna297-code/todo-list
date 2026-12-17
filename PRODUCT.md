# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Anna, the sole user — building this for her own personal task management. Not designed for other users.

## Product Purpose

A personal todo list: capture tasks, group them under projects, and track priority/due dates/completion. Built as a project in The Odin Project's Full Stack JavaScript curriculum (vanilla JS DOM manipulation, classes, webpack), and intended for Anna's own day-to-day use once finished.

## Positioning

N/A — personal tool, not a product competing in a market.

## Operating Context

Single-page app running entirely in the browser, built with webpack (`npm run dev` / `npm run build`). No login, no multi-device sync.

## Capabilities and Constraints

- Confirmed: quick capture is the priority job — fast add/edit/complete with minimal friction; full detail (description, notes) is secondary and can stay tucked away (e.g. behind the existing `<details>` disclosure).
- Confirmed: stays vanilla JS + webpack — no framework migration (React/Vue/etc.).
- Current evidence, not yet confirmed as a durable constraint: data persists via `localStorage` only (`src/storage.js`), no backend. The Odin curriculum covers async code and APIs next, so this may change later — don't assume it's permanently client-only.
- Existing domain model: `ProjectList` → `Project` → `Todo`, each with its own class (`src/project-list.js`, `src/project.js`, `src/todo.js`). Todos have title, description, due date, priority (high/medium/low), status (not done/complete), and notes.

## Brand Commitments

None established.

## Evidence on Hand

None (no existing testimonials/case studies/press — not applicable to a personal tool).

## Product Principles

1. Quick capture over completeness — adding/ticking off a todo should take as few steps as possible.
2. Priority and due dates should be scannable at a glance, not buried.
3. Keep the stack simple and dependency-light (vanilla JS, webpack, date-fns) — this is a learning project as much as a tool.

## Accessibility & Inclusion

None established yet.
