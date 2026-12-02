import path from "node:path";
import { readFileTrimSplitByNewline } from "../utils";
import { groupByNumber, sortByLength } from "./solution";

const data = await readFileTrimSplitByNewline(
  path.join(import.meta.dir, "./input"),
);

const groupedAndSorted = sortByLength(groupByNumber(data));

const multiplyInitialThree = (numberList: number[][]): number =>
  numberList
    .slice(groupedAndSorted.length - 3)
    .map((x) => {
      if (x[0]) {
        return x[0];
      }
      throw new Error("Array item does not exist");
    })
    .reduce((cur, prev, i) => {
      if (i === 0) {
        return prev;
      }
      return cur * prev;
    });

const topThree = multiplyInitialThree(groupedAndSorted);
const bottomThree = multiplyInitialThree(groupedAndSorted.toReversed());
console.log(topThree, bottomThree);
