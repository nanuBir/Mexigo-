# MAXIGO — Master Product & Engineering Manual (v1.0)

## 1. Product vision
Maxigo is an offline-first, cross-platform label design and printing workspace for small businesses. It should make professional label creation, reliable printing, template reuse, product data, and printer setup accessible to nontechnical users while offering precision tools to advanced users.

Brand: MAXIGO. Brand assets supplied by the owner are stored in `assets/`. The supplied logo is the source of truth; do not redraw, recolor, distort, or invent alternate logo forms without approval.

## 2. Product principles
- Simple surface, powerful engine.
- Offline-first: core design, saved templates, product data, and local printing should remain usable without internet wherever the platform supports it.
- Predictable physical output: millimetres, DPI, printer capabilities, calibration, safe margins and print preview are first-class.
- Preserve user data and drafts across upgrades.
- Modular architecture: changes in one module should not unexpectedly break others.
- Honest compatibility: no promise of universal support for every proprietary printer. Add support through tested adapters, operating-system print pathways, or documented protocols.
- Accessibility and responsive UI, especially Android phones.

## 3. Platforms and delivery
Target: web, Android, iOS, desktop. Prefer shared UI/business logic where viable. Platform-specific bridges are required for device APIs and printer connectivity. A PWA alone cannot access every USB, Bluetooth, serial, or native printer API on every platform. Platform support must be published as a tested compatibility matrix.

Deployment candidate: static web hosting/CDN for web UI; Firebase for auth, cloud data, storage, server-side entitlements and optional cloud functions. Native builds use a wrapper and bridge after platform capability tests.

## 4. Product boundaries and Billora
Maxigo and Billora are independent products. A shared outer launcher/product-switcher may provide convenience, but:
- Separate authentication/session, subscription, entitlements, admin, data, cloud collections, backups and business logic.
- Maxigo subscription grants only Maxigo entitlements.
- Billora requires its own plan and authorization.
- No automatic data transfer or entitlement sharing.
- When switching, save/restore draft state and warn about unsaved work.
- A locked Billora screen must clearly explain that Billora is a separate product and offer its own plan information.
- Future products may be added through the product-shell interface.

## 5. Main navigation and UX
Suggested navigation:
- Home
- Templates
- Create (prominent)
- Records/Print History
- Printer/Setup

Menu/sidebar:
- Account and connection state
- Products switcher
- Settings
- Data and backup
- Subscription
- Language
- Help/support

Home should show shop/account context, recent work, quick repeat, recently used templates, printer status, and actionable errors. UI should be responsive and feel like an installed product, not a generic website. Include light/dark themes and approved brand themes.

## 6. Modes
Easy Mode workflow: choose template → enter product details → preview → print.
Advanced Mode: precision designer, layers, geometry, typography, object properties and layout controls.
Both modes use the same template format and rendering pipeline.

## 7. Template system
Templates are data-driven and versioned, not fixed text. Support placeholders such as `{{product_name}}`, `{{weight}}`, `{{purity}}`, `{{price}}`, `{{barcode}}`, and configurable fields.
Categories initially include jewellery (gold, silver, rings, necklaces, bracelets), garments, barcode/QR, ecommerce/shipping, and general labels.
Users may duplicate official templates into their own editable copy. Official source templates are protected; user copies remain user-owned.
Template profiles should separate layout from physical media/roll profile where possible. Support multiple columns and repeat layouts.
Catalog supports search, filters by category, dimensions, media and printer compatibility.

Admin template lifecycle: draft → test/preview → approve → publish → version → catalog. Archive/unpublish should not silently delete user copies. Users can choose whether to adopt template updates.

## 8. Label Studio
Physical geometry:
- Width/height in mm
- Tail/fold line/front/back areas when applicable
- Margins, printable area, safe zone, cut lines
- Gap, roll direction, columns and media profile

Canvas:
- Accurate physical scale based on device/display limitations; explain when actual-size display cannot be guaranteed.
- Zoom, pan, fit, actual-size, fit-width, selection zoom; adaptive zoom range.
- X/Y rulers in mm, grid, guides, snapping, alignment guides.

Objects:
- Text, barcode, QR, image/logo, rectangle, circle, line, icons, time/date, border; optional freehand.
- Selection, multi-select, grouping, layers, duplicate, copy/paste, rotate, lock, delete, align/distribute, undo/redo.
- Selected-object inspector with X, Y, width, height and exact units.
- Inline text editing; contextual properties rather than disruptive dialogs.

Typography:
- Font families/categories including sans, serif, condensed, mono and supported Indic fonts.
- Font import (TTF/OTF) subject to licensing and platform storage limits.
- Weight, size, alignment, color/thermal conversion, character spacing, line spacing, rotation, wrap, fit, vertical alignment, optional outline.
- Fonts must render reliably for print, preferably embedded/rasterized by the rendering engine when printer fonts are unavailable.

Mobile:
- Keyboard must not obscure controls. Scroll focused field into view.
- Sticky actions above keyboard when possible.
- Draft/autosave, unsaved-change warnings, accessible touch targets.
- Desktop may use side inspector; mobile uses collapsible inspector/sheets.

## 9. Product data and records
Product database supports fields, barcode/QR, scan, template data mapping and reprint. Print history records item/template, quantity, date/time, printer, status, errors and reprint relationship.
CSV import/export and duplicate handling. User-entered or connected sales data may power business analytics; printing activity alone must not be misrepresented as sales.

## 10. Printing architecture
One central layout/render engine converts a template to a print job. Platform/protocol adapters handle output:
- OS print dialogs/drivers
- USB
- Bluetooth Classic/BLE where supported
- Wi-Fi/LAN
- Serial/COM on supported platforms
- PDF/image export
- Thermal protocols/languages such as TSPL, ZPL, ESC/POS where verified

Adapter interface should expose discovery, connection, capabilities, job submission, status/error, cancellation where supported, and diagnostics. Printer model/protocol support must be test-verified.
Native bridges are needed where browser APIs are restricted. iOS browser Bluetooth limitations and other OS restrictions must be documented. Proprietary devices may require vendor SDKs or drivers.

Calibration profiles are saved per printer/media combination. Wizard includes test print and user-assisted measurement of offset, scale, gap and orientation. Calibration cannot be assumed to auto-measure unless printer hardware provides that capability.

## 11. Print preview and safety
Preview should show physical dimensions, orientation, columns, printable area, data substitutions, barcode/QR readability indicators where practical, clipping and overflow warnings. Require explicit print confirmation for potentially large quantities. Reprint should be traceable. Maintain print-job state and retries carefully to avoid accidental duplicate prints.

## 12. Offline and synchronization
Local database is primary for active work. Cloud sync is queued and batched:
- Pending changes queue
- Retry with backoff and jitter
- Idempotent operation IDs
- Conflict rules per data type
- Sync checkpoints
- Incremental version manifests; avoid re-downloading unchanged templates/assets
- Sync status UI and manual retry
- No cloud dependency for basic local printing/design

Cloud data should be scoped by account and tenant. Rules deny access by default. Server-side entitlements are authoritative for paid features.

## 13. Accounts, plans and subscription
Proposed monthly tiers (subject to final approval):
- Starter ₹0: one user/device; core templates, basic designer, text/barcode/QR/logo, basic fonts, local data, PDF/image export, basic print, JSON backup, limited custom templates.
- Basic ₹49: one user, one device; full catalog, limited custom formats, expanded typography, calibration, cloud backup/sync, history, data import.
- Plus ₹99: one user, two devices; advanced designer, custom templates (fair-use), font import, layers/grouping, Sheets integration, advanced import/export, cloud sync, printer profiles.
- Pro ₹199: one user, three devices; advanced business/database tools, automation, extended storage, analytics, backup/recovery and priority support.

Device authorization and active-session policy are separate settings. If only one active device at a time is desired, enforce session handoff with clear UX. Device counts and entitlements are configurable, not hardcoded.

Billing may begin with manual UPI/QR renewal and verified admin activation, later gateway/webhook. Screenshot alone is not proof of payment; verify transaction details.

## 14. Admin console
Role-based sections:
- Overview
- Users/accounts
- Plans/entitlements
- Templates
- Printer compatibility
- Orders/consumables
- Payments/renewals
- Analytics/reports
- Notifications
- App versions/release
- Settings

User record: account ID, profile, registration, plan/expiry, device registrations, last sync, usage/storage, template count, payment history and status. Actions must be permission-gated and logged.
Roles: Owner/Super Admin, Support, Sales, Subscription Manager, Template Designer, Publisher, Operations.
Plan feature matrix, limits, trials, overrides, maintenance flags and rollout controls are configuration-driven.

Template admin supports geometry/media, category, printer profile, preview, test status, versions, publication and archive.
Analytics include users, growth, active users, plans, renewals, payment verification, device activity, popular templates/printers, failures, sync errors, support, orders and sales. Date filters and drill-down.
Sensitive admin access is restricted and audited.

## 15. Analytics for users
Paid tiers may show print activity, daily/weekly/monthly counts, templates/printers, failure/reprint rates, estimated consumable usage and product print frequency.
Business analytics (sales, revenue, profit, stock, customers, dues) only when actual sales/inventory data exists or is connected. Clearly label estimates and data source.

## 16. Consumables and custom roll orders
In-app catalog and inquiry:
- roll type, dimensions, gap, direction, core, material/adhesive, quantity, compatible printer, custom specs/image, delivery details
- quote, approval, payment, production, dispatch, tracking, delivery
Admin workflow and order analytics. Subscription and physical consumables are separate revenue streams.

## 17. Backup, export and recovery
JSON backup for structured data; optional ZIP bundle for assets/fonts/templates. CSV export for records. Recovery preview, validation, version compatibility and restore confirmation. Backups should not be silently overwritten. Cloud backup retention policy is configurable and communicated.

## 18. Security, privacy and reliability
- Firebase rules least privilege; validate sensitive operations server-side.
- No secrets or signing keys in public source.
- Secure token/session handling; revoke devices.
- Audit logs for admin actions.
- Transport encryption; platform secure storage for credentials.
- Data export and deletion workflow.
- Crash/error monitoring without unnecessary personal data.
- Migration backups, staged rollout, feature flags and rollback.
- Never claim backup/recovery is guaranteed until tested.

## 19. Testing
Test matrix:
- Unit tests for geometry, mapping, rendering, barcode/QR, entitlement rules and sync.
- Integration tests for local DB, Firebase rules, printer adapters and import/export.
- UI tests for mobile keyboard, resize, orientation, touch, drafts and navigation.
- Physical printer testing for each supported model/protocol, media profile, DPI, calibration and print density.
- Offline/poor network, conflict, retry, duplicate job, crash, update and restore tests.
- Security tests: cross-account data access, revoked device, admin roles and entitlement bypass.
- Regression test before every release.

## 20. Development phases
Phase 0: requirements freeze, risk register, hardware/platform capability experiments.
Phase 1: repository setup, design system, app shell, local DB, navigation, autosave.
Phase 2: template format, basic/easy mode, product fields, preview.
Phase 3: advanced designer and geometry.
Phase 4: render engine, PDF/image output and first verified printer adapter.
Phase 5: printer discovery/connectivity, calibration, test matrix.
Phase 6: product database, history, import/export, backup.
Phase 7: cloud auth/sync, security rules and offline queue.
Phase 8: subscriptions, device authorization, admin.
Phase 9: analytics, Sheets integration, consumables ordering.
Phase 10: native wrappers, platform bridges, store packaging and release.
Phase 11: Billora switcher integration as a separate product module, only after its boundary and access rules are tested.

## 21. AI coding-agent rules
- Read `README.md`, `docs/MASTER_MANUAL.md`, `docs/ARCHITECTURE.md` and `docs/WORKFLOW.md` before changing code.
- Do one task at a time; state target files and acceptance criteria.
- Do not rewrite unrelated modules or replace architecture without approval.
- Before risky changes, create a branch/checkpoint and explain rollback.
- Keep secrets out of Git; use environment variables and secure config.
- Update tests and documentation for changes.
- Do not deploy, publish, delete data, rotate credentials or perform paid actions without explicit approval.
- After task, report files changed, tests run, known risks, and next smallest task.
- If requirements conflict or are unclear, stop and ask instead of guessing.

## 22. Current status and open decisions
This is a living master specification, not a claim that the complete app has already been implemented.
Open decisions include final framework/wrapper, actual supported printer test matrix, cloud schema and conflict policy, billing provider, device/session policy, exact plan entitlements, initial template catalog, and release target order.


## Foundation UI build notes (2026-11-25)
The first UI shell is implemented using React + TypeScript + Vite. Screens currently represent navigation and placeholders only. Theme is stored locally. Search and toast interactions are UI-only. No database, cloud, printing, templates or subscription services are connected yet. Keep this maturity distinction visible.

## Local development commands
Requires Node.js 20+ and npm:
- `npm install` — install dependencies
- `npm run dev` — local development server
- `npm run typecheck` — TypeScript check
- `npm run build` — production build
- `npm run preview` — preview built web app

The 0.1.0 foundation has not completed a production build verification because npm dependency installation timed out in the development environment. Verify these commands in an internet-connected environment before deployment.

## Local template storage milestone
The browser IndexedDB database is named `maxigo-local`, version 1, and the object store `templates` uses template `id` as key. Templates are local to the current browser/device profile. The current starter templates are catalog seed records; official starter templates cannot be deleted, but the user can duplicate them into personal copies. Saved blank formats include mm dimensions and category. Template element schema currently supports text, barcode, and QR record types, though the canvas renderer is not implemented yet. This is not cloud-synced and no backup/export has been implemented.

## Label Studio canvas (MVP)
Open Create → Open Label Studio. Choose a saved template from the dropdown. Starter templates are copied to personal templates when selected, so official seed layouts remain unchanged. Add Text, Barcode, or QR placeholder objects from the toolbar. Click an object to select it; drag it on the canvas or use Properties to edit X, Y, width, height (mm). Text objects expose content, font size and bold; barcode/QR objects expose value. Duplicate or delete the selected object. Zoom is adjustable from 25% to 300%; grid can be toggled. Save stores the template in IndexedDB on this browser/device.

Important: current barcode bars and QR pattern are illustrative placeholders and cannot be scanned. Canvas size on screen is an approximate physical representation; display and printer calibration are not yet built. No print command is connected.


## Label Studio Build 0.5 controls
Barcode elements preview as CODE128 using the entered value; QR elements render a QR matrix from the entered value. Text elements offer left/center/right alignment and a small list of common system font families. These settings are saved in the template element data. Rendering libraries must be installed before app execution. Printed output still needs printer-specific calibration and real-device scan tests; screen preview is not proof of printer compatibility.


## Label Studio Build 0.9 — Layers panel
The Properties sidebar now starts with a Layers panel. Every text, barcode and QR object appears in the list; the topmost object is shown first. Tap/click a row to select that object and edit it in Properties. Use ↑ / ↓ to move one stacking level, or ⇈ / ⇊ to bring the selected object to the front or send it to the back. The order shown in Layers is the same stacking order used by the canvas and PNG preview. Reordering can be undone with Undo and restored with Redo. Locked objects can still be reordered; locking only protects their position/rotation.

**Important:** PNG export remains a design preview. Exact printer calibration, driver integration and verified physical output are separate future milestones.


## Template Library — Build 1.7.0
The starter catalog has 19 read-only layouts for Jewellery, Garments, Barcode & QR, Shipping and General. Browse with category chips or search names/categories/dimensions. Choose **Make a copy** to create a user-owned copy stored locally, then select it in Label Studio for editing. The official source definitions cannot be modified or deleted through the library.

Catalog formats include jewellery 38×12, 63×12, 90×12, 90×15, 92×12, 92×15, 100×12, 100×15, 50×25, 40×40, 50×50, 100×100 and 100×150 mm; garment 50×25 and 100×100 mm; barcode product 50×30 mm; retail 50×50 mm; shipping 100×150 mm; and blank general 100×100 mm. Placeholder tokens such as `{{product_name}}` are example text only; product-data binding, folded tag geometry, and final print rendering are future work.
