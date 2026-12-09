import { test, expect } from "bun:test";
import {
  calculateDistance,
  validateAndCalculateTotalDistance,
} from "./solution";

test("exhaustive test of distance calculation", () => {
  expect(calculateDistance("r", "r")).toBe(6);
  expect(calculateDistance("r", "o")).toBe(1);
  expect(calculateDistance("r", "y")).toBe(2);
  expect(calculateDistance("r", "g")).toBe(3);
  expect(calculateDistance("r", "b")).toBe(4);
  expect(calculateDistance("r", "v")).toBe(5);

  expect(calculateDistance("o", "r")).toBe(5);
  expect(calculateDistance("o", "o")).toBe(6);
  expect(calculateDistance("o", "y")).toBe(1);
  expect(calculateDistance("o", "g")).toBe(2);
  expect(calculateDistance("o", "b")).toBe(3);
  expect(calculateDistance("o", "v")).toBe(4);

  expect(calculateDistance("y", "r")).toBe(4);
  expect(calculateDistance("y", "o")).toBe(5);
  expect(calculateDistance("y", "y")).toBe(6);
  expect(calculateDistance("y", "g")).toBe(1);
  expect(calculateDistance("y", "b")).toBe(2);
  expect(calculateDistance("y", "v")).toBe(3);

  expect(calculateDistance("g", "r")).toBe(3);
  expect(calculateDistance("g", "o")).toBe(4);
  expect(calculateDistance("g", "y")).toBe(5);
  expect(calculateDistance("g", "g")).toBe(6);
  expect(calculateDistance("g", "b")).toBe(1);
  expect(calculateDistance("g", "v")).toBe(2);

  expect(calculateDistance("b", "r")).toBe(2);
  expect(calculateDistance("b", "o")).toBe(3);
  expect(calculateDistance("b", "y")).toBe(4);
  expect(calculateDistance("b", "g")).toBe(5);
  expect(calculateDistance("b", "b")).toBe(6);
  expect(calculateDistance("b", "v")).toBe(1);

  expect(calculateDistance("v", "r")).toBe(1);
  expect(calculateDistance("v", "o")).toBe(2);
  expect(calculateDistance("v", "y")).toBe(3);
  expect(calculateDistance("v", "g")).toBe(4);
  expect(calculateDistance("v", "b")).toBe(5);
  expect(calculateDistance("v", "v")).toBe(6);
});

test("correct total from short instruction sets", () => {
  expect(validateAndCalculateTotalDistance("obbvb")).toBe(16);
  expect(validateAndCalculateTotalDistance("roygbv")).toBe(11);
  expect(validateAndCalculateTotalDistance("vbgyor")).toBe(30);
  expect(validateAndCalculateTotalDistance("vvvvvv")).toBe(35);
});
