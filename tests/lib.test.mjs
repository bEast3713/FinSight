import { test } from "node:test";
import assert from "node:assert/strict";
import { linearRegression } from "../src/lib/regression.ts";
import { formatBillions, formatPercent, formatTrillions } from "../src/lib/formatters.ts";

test("linearRegression fits a perfect line", () => {
  const { slope, intercept, forecast } = linearRegression([
    { x: 0, y: 1 },
    { x: 1, y: 3 },
    { x: 2, y: 5 },
  ]);
  assert.equal(slope, 2);
  assert.equal(intercept, 1);
  assert.equal(forecast(3), 7);
});

test("linearRegression handles empty input", () => {
  const { slope, intercept, forecast } = linearRegression([]);
  assert.equal(slope, 0);
  assert.equal(intercept, 0);
  assert.equal(forecast(2028), 0);
});

test("linearRegression handles constant x without dividing by zero", () => {
  const { slope, intercept } = linearRegression([
    { x: 2024, y: 10 },
    { x: 2024, y: 20 },
  ]);
  assert.equal(slope, 0);
  assert.equal(intercept, 15);
});

test("linearRegression forecasts a declining series", () => {
  const { forecast } = linearRegression([
    { x: 2022, y: 100 },
    { x: 2023, y: 90 },
    { x: 2024, y: 80 },
  ]);
  assert.equal(forecast(2025), 70);
});

test("formatters render billions, trillions and signed percents", () => {
  assert.equal(formatBillions(12.34), "$12.3B");
  assert.equal(formatTrillions(2500), "$2.50T");
  assert.equal(formatPercent(4.26), "+4.3%");
  assert.equal(formatPercent(-1.24), "-1.2%");
  assert.equal(formatPercent(0), "+0.0%");
});
