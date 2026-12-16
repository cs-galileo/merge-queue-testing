import { test } from "node:test";
import assert from "node:assert/strict";

// Deliberate: fails about half the time (scenario 3).
test("flaky", () => assert.ok(Math.random() < 0.5));
