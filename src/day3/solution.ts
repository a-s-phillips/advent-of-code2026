import { trimAndSplitByNewline } from "../utils";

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
    return row[0] === true ? [0].concat(vertices) : vertices;
  }

  const nextVertex = findNextVertex(vertices.at(-1) || 0, row);
  if (nextVertex === -1) {
    return row[0] === true ? [0].concat(vertices) : vertices;
  }

  return findAllVerticesInRow(row, vertices.concat(nextVertex), i + 1);
};

export const findPotentialSecondVertices = (
  rowVertices: number[],
  row: number,
  col: number,
  gridLength: number,
) => rowVertices.filter((vertex) => vertex - col <= gridLength - 1 - row);

const hasSquare = (grid: Grid, col: number, rowIndex: number, size: number) => {
  const secondRow = grid[rowIndex + size];
  if (!secondRow) {
    return false;
  }

  const thirdCell = secondRow[col];
  if (!thirdCell) {
    return false;
  }

  const fourthCell = secondRow[col + size];
  if (!fourthCell) {
    return false;
  }

  return true;
};

export const findNumberOfSquaresInGrid = (grid: Grid): number => {
  return grid.reduce((prev: number, row, rowIndex): number => {
    const rowVertices = findAllVerticesInRow(row, [], 0);
    return (
      prev +
      rowVertices.reduce(
        (prev, col, i): number =>
          col >= grid.length - 1
            ? prev
            : prev +
              findPotentialSecondVertices(
                rowVertices.slice(i + 1),
                rowIndex,
                col,
                grid.length,
              ).reduce(
                (prev: number, cur: number): number =>
                  hasSquare(grid, col, rowIndex, cur - col) ? prev + 1 : prev,
                0,
              ),
        0,
      )
    );
  }, 0);
};
