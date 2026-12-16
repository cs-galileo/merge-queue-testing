import { test } from "node:test";
import assert from "node:assert/strict";
import { sum, multiply } from "../src/math.js";

test("sum", () => assert.equal(sum(2, 3), 5));
test("multiply", () => assert.equal(multiply(2, 3), 6));
