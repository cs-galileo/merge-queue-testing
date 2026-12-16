import { test } from "node:test";
import assert from "node:assert/strict";
import { GREETING } from "../src/greeting.js";

test("greeting", () => assert.equal(GREETING, "hello"));
