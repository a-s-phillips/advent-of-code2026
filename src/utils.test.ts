import { test, expect, describe } from "bun:test";
import { trimAndSplitByNewline } from "./utils";
import path from "node:path";

describe("split by new line", () => {
  test("split list by new line", () => {
    console.log(path.join(import.meta.dir, "./foo"));
    expect(trimAndSplitByNewline("100\n200\n300\n")).toEqual([
      "100",
      "200",
      "300",
    ]);
    expect(trimAndSplitByNewline("100\n200\n\n300\n")).toEqual([
      "100",
      "200",
      "",
      "300",
    ]);
  });
});
