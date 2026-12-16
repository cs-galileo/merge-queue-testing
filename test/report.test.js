import { test } from "node:test";
import assert from "node:assert/strict";
import { total, area } from "../src/report.js";

test("total", () => assert.equal(total([1, 2, 3]), 6));
test("area", () => assert.equal(area(4, 5), 20));
