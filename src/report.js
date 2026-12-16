import { sum, multiply } from "./math.js";

export function total(items) {
  return items.reduce((acc, n) => sum(acc, n), 0);
}

export function area(w, h) {
  return multiply(w, h);
}
