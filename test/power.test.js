import { test } from "node:test";
import assert from "node:assert/strict";
import { power } from "../src/power.js";

test("power", () => assert.equal(power(2, 3), 8));
