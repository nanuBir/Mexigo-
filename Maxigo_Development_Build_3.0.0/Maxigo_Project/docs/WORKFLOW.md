# Development Workflow
1. Read `MAXIGO_AI.md`, `docs/PROJECT_MAP.md`, `docs/STATUS.md`, and this workflow.
2. Confirm one scoped task and acceptance criteria.
3. Identify target files via the map; inspect those files only.
4. Check repository status and preserve existing changes.
5. Make a checkpoint/branch for risky changes.
6. Implement the smallest coherent change, respecting module contracts.
7. Run focused tests and any available typecheck/lint/build.
8. Record exact commands/results; don't claim unrun tests.
9. Update map/status/changelog/manual if behavior or architecture changed.
10. Report changed files, verification, risk, rollback and next task.
No deployment, publishing, destructive operation, paid action, credential change or production data mutation without explicit approval.

## Template data milestone
- Storage: browser IndexedDB, database `maxigo-local`, store `templates`, schema version 1.
- Data contract: `src/modules/templates/templateModel.ts`.
- Persistence API: `src/modules/templates/templateStore.ts`.
- UI form: `src/modules/templates/TemplateForm.tsx`.
- Screen wiring: `src/app/App.tsx` (`TemplatesPage`, `CreatePage`).
- When changing schema, increment DB_VERSION and write a migration in `openDb()`; do not delete existing user records.


## Printer implementation safety
The adapter contract is platform-neutral. Implement platform-specific connection bridges in isolated adapters, then register only after device discovery/connect/submit/status behavior is tested. Protocol command samples are educational previews only; don't present a sample download as a successful print. For uncertain job outcomes, warn about possible duplicate labels before retry.

## Native LAN bridge notes (Build 2.6.0)
- Native TCP socket printing is a raw transport, not a printer driver. Default port 9100 is common but user-configurable; validate printer model/network settings.
- Do not report print success from socket write alone. Native bridge must be built and tested on device; discovery, device status, acknowledgement, retries and automatic network scanning are not implemented.


## Print Output (Build 3.0.0)
Label Studio renders the current template to a raster canvas at 12 px/mm and sends it to the browser/OS print dialog. Use the exact label/media page size, 100% / Actual size, disable Fit-to-page, and check printer calibration. This is not a native TSPL/ZPL pipeline; no physical print success is inferred. Queue and print-record capture are separate pending integrations.
