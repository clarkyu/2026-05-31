import { test } from "node:test";
import assert from "node:assert/strict";
import { subtotal, applyDiscount } from "../src/cart.js";

test("subtotal: sums price * quantity across items", () => {
  const items = [
    { price: 2.5, quantity: 4 }, // 10.00
    { price: 1.0, quantity: 3 }, //  3.00
  ];
  assert.equal(subtotal(items), 13);
});

test("subtotal: returns 0 for an empty cart", () => {
  assert.equal(subtotal([]), 0);
});

test("subtotal: throws on non-array input", () => {
  assert.throws(() => subtotal(null), TypeError);
});

test("subtotal: throws on negative price or quantity", () => {
  assert.throws(() => subtotal([{ price: -1, quantity: 1 }]), RangeError);
  assert.throws(() => subtotal([{ price: 1, quantity: -1 }]), RangeError);
});

test("applyDiscount: applies a percentage and rounds to 2 decimals", () => {
  assert.equal(applyDiscount(100, 25), 75);
  assert.equal(applyDiscount(19.99, 10), 17.99);
});

test("applyDiscount: 0% leaves the amount unchanged", () => {
  assert.equal(applyDiscount(42, 0), 42);
});

test("applyDiscount: rejects out-of-range percentages", () => {
  assert.throws(() => applyDiscount(100, -5), RangeError);
  assert.throws(() => applyDiscount(100, 150), RangeError);
});
