import { test, expect, describe } from "bun:test";
import { findNextVertex } from "./solution";

test("find next vertex in row", () => {
  expect(findNextVertex(0, [true, false, false, false, true])).toBe(4);
  expect(findNextVertex(1, [false, true, false, true, false])).toBe(3);
});
