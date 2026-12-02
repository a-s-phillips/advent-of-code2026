import { test, expect } from "bun:test";
import { groupByNumber, sortByLength } from "./solution";

const testData = [
  "57",
  "57",
  "55",
  "57",
  "76",
  "78",
  "57",
  "45",
  "43",
  "78",
  "43",
  "76",
  "43",
  "78",
  "57",
  "45",
  "57",
  "76",
  "43",
  "43",
  "76",
];

test("each group contains one value", () => {
  const result = groupByNumber(testData);
  for (const group of result) {
    const x = group[0];
    expect(x).toBeDefined();
    if (!x) {
      throw new Error(`Item at index 0 in group ${group} is undefined`);
    }
    for (const y of group) {
      expect(y).toBe(x);
    }
  }
});

test("sort list of number lists by length", () => {
  const a = [[1, 1, 1, 1], [2, 2, 2], [3], [4, 4]];
  expect(sortByLength(a)).toEqual([[3], [4, 4], [2, 2, 2], [1, 1, 1, 1]]);
  expect(sortByLength(groupByNumber(testData))).toEqual([
    [55],
    [45, 45],
    [78, 78, 78],
    [76, 76, 76, 76],
    [43, 43, 43, 43, 43],
    [57, 57, 57, 57, 57, 57],
  ]);
});
