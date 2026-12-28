import { findNumberOfSquaresInGrid } from "./solution";

const data = await Bun.file(`${Bun.env.INPUT_DIR}/day3`).text();

export const strToGrid = (str: string): boolean[][] =>
  str
    .split("\n")
    .map((x) => x.split("").map((y) => (y === "#" ? true : false)));

const grid = strToGrid(data);
console.log(findNumberOfSquaresInGrid(grid));
