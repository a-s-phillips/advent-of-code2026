import { trimAndSplitByNewline } from "../utils";

type Row = boolean[];
type Grid = Row[];
type Coord = { x: number; y: number };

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

export const findAllPotentialSecondVertices = (point: Coord, grid: Grid) =>
  grid.slice(point.y).reduce(
    (prev: Coord[], cur, y): Coord[] =>
      prev.concat(
        findAllVerticesInRow(cur.slice(point.x + 1), [], 0).map((x) => ({
          x: x + point.x + 1,
          y: point.y + y,
        })),
      ),
    [],
  );

const findSquare = (pointA: Coord, pointB: Coord, grid: Grid) => {
  const gridSize = grid.length;
  const delta = { x: pointB.x - pointA.x, y: pointB.y - pointA.y };
  const pointC = { x: pointB.x + delta.y * -1, y: pointB.y + delta.x };
  if (
    pointC.x < 0 ||
    pointC.x >= gridSize ||
    pointC.y < 0 ||
    pointC.y >= gridSize ||
    !grid[pointC.y]?.[pointC.x]
  ) {
    return false;
  }

  const pointD = { x: pointC.x + delta.x * -1, y: pointC.y + delta.y * -1 };
  if (
    pointD.x < 0 ||
    pointD.x >= gridSize ||
    pointD.y < 0 ||
    pointD.y >= gridSize ||
    !grid[pointD.y]?.[pointD.x]
  ) {
    return false;
  }
  return true;
};

export const findAllSquaresInGrid = (grid: Grid) =>
  grid.reduce(
    (totalSquares, row, y) => {
      const rowSquares = row.reduce(
        (rowSquares, cell, x) => {
          if (!cell) {
            return rowSquares;
          }

          const squares = findAllPotentialSecondVertices({ x, y }, grid).reduce(
            (prev, secondCell) => {
              const hasSquare = findSquare(
                { x, y },
                { x: secondCell.x, y: secondCell.y },
                grid,
              );
              return {
                part1:
                  hasSquare && secondCell.y === y ? prev.part1 + 1 : prev.part1,
                part2: hasSquare ? prev.part2 + 1 : prev.part2,
              };
            },
            { part1: 0, part2: 0 },
          );

          return {
            part1: rowSquares.part1 + squares.part1,
            part2: rowSquares.part2 + squares.part2,
          };
        },
        { part1: 0, part2: 0 },
      );
      return {
        part1: totalSquares.part1 + rowSquares.part1,
        part2: totalSquares.part2 + rowSquares.part2,
      };
    },
    { part1: 0, part2: 0 },
  );
