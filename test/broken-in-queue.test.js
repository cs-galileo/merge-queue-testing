import { test } from "node:test";
import assert from "node:assert/strict";

// Deliberate: passes on the PR, fails in the merge queue (scenario 2).
test("fails only in the merge queue", () => {
  assert.notEqual(process.env.GITHUB_EVENT_NAME, "merge_group");
});
