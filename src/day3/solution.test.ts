import { test, expect } from "bun:test";
import {
  findAllVerticesInRow,
  findNextVertex,
  findAllPotentialSecondVertices,
  findAllSquaresInGrid,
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

test("find potential second vertices at any angle from a given point", () => {
  expect(
    findAllPotentialSecondVertices({ x: 1, y: 0 }, [
      [false, true, false, false, false],
      [false, false, false, false, true],
      [false, false, false, false, false],
      [true, false, false, false, false],
      [false, false, false, true, false],
    ]),
  ).toEqual([
    { x: 4, y: 1 },
    { x: 3, y: 4 },
  ]);
});

test("find all squares from any given angle from any given point", () => {
  expect(
    findAllSquaresInGrid([
      [true, false, false, false, true],
      [false, false, false, false, false],
      [false, false, false, false, false],
      [false, false, false, false, false],
      [true, false, false, false, true],
    ]).part2,
  ).toBe(1);
  expect(
    findAllSquaresInGrid([
      [false, true, false, false, false],
      [false, false, false, false, true],
      [false, false, false, false, false],
      [true, false, false, false, false],
      [false, false, false, true, false],
    ]).part2,
  ).toBe(1);

  expect(
    findAllSquaresInGrid([
      [true, false, false, true, false, false, true],
      [false, false, false, false, false, false, false],
      [false, false, false, false, false, false, false],
      [true, false, false, true, false, false, true],
      [false, false, false, false, false, false, false],
      [false, false, false, false, false, false, false],
      [true, false, false, true, false, false, true],
    ]).part2,
  ).toBe(6);
});
