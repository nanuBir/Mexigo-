# Tests
Test geometry, template mapping, rendering, entitlement enforcement, sync and adapter behavior. Add a hardware verification log for physical printers.


### Print queue model (Build 2.8.0)
- Run: `node tests/print-queue-model.test.cjs`
- Covers input validation, queue limit, create, cancel, requeue/retry count, manual completion and payload cap.
