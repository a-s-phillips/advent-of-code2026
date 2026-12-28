import { findAllSquaresInGrid } from "./solution";

const data = await Bun.file(`${Bun.env.INPUT_DIR}/day3`).text();

export const strToGrid = (str: string): boolean[][] =>
  str
    .split("\n")
    .map((x) => x.split("").map((y) => (y === "#" ? true : false)));

const answer = findAllSquaresInGrid(strToGrid(data));
console.log(answer.part1);
console.log(answer.part2);
