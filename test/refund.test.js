import assert from "node:assert/strict";
import { test } from "node:test";
import { fullRefund, refund } from "../src/refund.js";

test("refunds part of an order", () => {
  assert.deepEqual(refund({ paid: 5000 }, 1200), { paid: 5000, refunded: 1200, balance: 3800 });
});

test("refuses a refund larger than the amount paid", () => {
  assert.throws(() => refund({ paid: 5000 }, 6000), /exceeds/);
});

test("refuses a second refund", () => {
  assert.throws(() => refund({ paid: 5000, refunded: 100 }, 100), /already refunded/);
});

test("a full refund returns everything paid", () => {
  assert.deepEqual(fullRefund({ paid: 5000 }), { paid: 5000, refunded: 5000, balance: 0 });
});
