# Sprint0 Mobile — MCP Data Visualizer & PWA

A lightweight, mobile-first Progressive Web App (PWA) for [`app.sprint0.dev`](https://app.sprint0.dev/). Built as a **mobile MCP data visualizer and quick-triage UI** so Product Owners and testers can check story statuses, review dashboards, swipe through boards, and comment on the go.

> **Credits & Attribution:** Original **Sprint0** (`app.sprint0.dev`) and its MCP server are built and owned by **Fiscal Ox**. `sprint0-mobile` is an independent mobile UI client and MCP data visualizer layered on top of Sprint0's official OAuth 2.0 + MCP interface.

---

## Screenshots

| Focus & Quick Triage | KPI & Pipeline Dashboard |
| :---: | :---: |
| ![Focus View](docs/screenshots/focus.png) | ![Dashboard View](docs/screenshots/dashboard.png) |

| Kanban Board | Stories Search & Detail |
| :---: | :---: |
| ![Board View](docs/screenshots/board.png) | ![Stories View](docs/screenshots/stories.png) |

---

## Key Features
- **Focus View:** Surfaces stories waiting for review, AI approval status (`AI Waiting` / `AI Approved`), and overdue items at a glance.
- **Animated Dashboard:** Displays completion ring, Success KPI grade, status pipeline mix, and stale/overdue risk buckets.
- **Mobile Kanban Board & Stories List:** Fast client-side filtering, search, status updates, and commenting.
- **Zero-Dependency Node Proxy (`Node >= 20`):** Handles Sprint0 OAuth 2.0 + PKCE (`sprint0:read`, `sprint0:write`), singleflight MCP caching, TTL reads, and cache invalidation on writes.
- **Installable PWA:** Works offline-first for static shell assets and installs directly from Android Chrome (`Add to Home screen`).

## Run Locally
```bash
npm start
# Open http://127.0.0.1:3737
```

## Run Tests
```bash
npm test
```
