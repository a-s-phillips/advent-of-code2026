import { trimAndSplitByNewline } from "../utils";

type Coords = { x: number; y: number };
type Square = { location: Coords; length: number };
type Row = boolean[];
type Grid = Row[];

export const inputStringToGrid = (input: string): Grid => {
  const splitInput = trimAndSplitByNewline(input);

  return splitInput.map((line) =>
    line.split("").map((cell: string) => {
      if (cell !== "#" && cell !== ".") {
        throw new Error(
          `Unexpected char '${cell}' found in line. Cells must only contain '.' or '#'.`,
        );
      }
      return cell === "#";
    }),
  );
};

// given a grid and the location of a known cell
// find a second cell on the same row to the right of the given cell
// for a second cell to be valid, it cannot be further away from the known cell than the known cell is from the bottom
// of the grid
// e.g.
//  .....
//  .....
//  .....
//  ..#.#
//  .....
//  (2,3) is the known point, but (4, 3) is not a potential second point because the resulting square would be overflow
//  the bottom edge of the grid
//
// if no cell is found, no potential square exists

export const findNextVertex = (knownVertexIndex: number, row: Row) => {
  const nextVertexIndex = row.slice(knownVertexIndex + 1).indexOf(true);
  return nextVertexIndex === -1
    ? nextVertexIndex
    : nextVertexIndex + knownVertexIndex + 1;
};

export const findAllVerticesInRow = (
  row: Row,
  vertices: number[],
  i: number,
): number[] => {
  if (i === row.length) {
    return vertices;
  }

  const nextVertex = findNextVertex(vertices.at(-1) || 0, row);
  if (nextVertex === -1) {
    return vertices;
  }

  return i === row.length
    ? vertices
    : findAllVerticesInRow(row, vertices.concat(nextVertex), i + 1);
};
