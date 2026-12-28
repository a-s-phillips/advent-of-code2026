import { test, expect } from "bun:test";
import {
  findAllVerticesInRow,
  findNextVertex,
  findPotentialSecondVertices,
  findNumberOfSquaresInGrid,
} from "./solution";

test("find index of next vertex in row", () => {
  expect(findNextVertex(0, [true, false, false, false, true])).toBe(4);
  expect(findNextVertex(1, [false, true, false, true, false])).toBe(3);
});

test("find indices of all vertices in a row", () => {
  expect(
    findAllVerticesInRow([false, false, false, false, false], [], 0),
  ).toEqual([]);
  expect(findAllVerticesInRow([true, true, true, true, true], [], 0)).toEqual([
    0, 1, 2, 3, 4,
  ]);
  expect(
    findAllVerticesInRow([true, false, false, false, true], [], 0),
  ).toEqual([0, 4]);
});

test("find potential second vertices given known grid data", () => {
  expect(findPotentialSecondVertices([4], 0, 0, 5)).toEqual([4]);
  expect(findPotentialSecondVertices([3], 3, 1, 5)).toEqual([]);
  expect(findPotentialSecondVertices([2, 3], 3, 1, 5)).toEqual([2]);
});

test("part 1 findNumberOfSquaresInGrid", () => {
  expect(
    findNumberOfSquaresInGrid([
      [true, false, false, false, true],
      [false, false, false, false, false],
      [false, false, false, false, false],
      [false, false, false, false, false],
      [true, false, false, false, true],
    ]),
  ).toBe(1);
  expect(
    findNumberOfSquaresInGrid([
      [false, true, false, false, true],
      [false, false, false, false, false],
      [false, false, false, false, false],
      [false, true, false, false, true],
      [false, false, false, false, false],
    ]),
  ).toBe(1);
  expect(
    findNumberOfSquaresInGrid([
      [false, false, false, false, false],
      [false, false, false, false, false],
      [false, true, true, false, false],
      [false, true, true, false, false],
      [false, false, false, false, false],
    ]),
  ).toBe(1);

  expect(
    findNumberOfSquaresInGrid([
      [true, false, false, true],
      [false, true, true, false],
      [false, true, true, false],
      [true, false, false, true],
    ]),
  ).toBe(2);
  expect(
    findNumberOfSquaresInGrid([
      [true, false, false, false, true],
      [false, false, false, false, false],
      [false, false, true, false, true],
      [false, false, false, false, false],
      [true, false, true, false, true],
    ]),
  ).toBe(2);
  expect(
    findNumberOfSquaresInGrid([
      [true, false, false, false, true, false, false],
      [false, false, false, false, false, false, false],
      [false, false, true, false, false, false, true],
      [false, false, false, false, false, false, false],
      [true, false, false, false, true, false, false],
      [false, false, false, false, false, false, false],
      [false, false, true, false, false, false, true],
    ]),
  ).toBe(2);
  expect(
    findNumberOfSquaresInGrid([
      [false, true, true, false, false],
      [false, true, true, false, true],
      [false, false, false, false, false],
      [true, false, true, true, false],
      [false, false, true, true, false],
    ]),
  ).toBe(2);

  expect(
    findNumberOfSquaresInGrid([
      [true, false, true, false, true],
      [false, false, false, false, false],
      [true, false, true, false, true],
      [false, false, false, false, false],
      [true, false, true, false, true],
    ]),
  ).toBe(5);

  expect(
    findNumberOfSquaresInGrid([
      [true, true, true, true, true],
      [true, true, true, true, true],
      [true, true, true, true, true],
      [true, true, true, true, true],
      [true, true, true, true, true],
    ]),
  ).toBe(30);
});
