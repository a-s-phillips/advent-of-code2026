const readFileAndParse = async (
  path: string,
  parser: (lines: string) => string[],
): Promise<string[]> => {
  const file = await Bun.file(path).text();
  return parser(file);
};

export const trimAndSplitByNewline = (lines: string): string[] =>
  lines.trim().split("\n");

export const readFileTrimSplitByNewline = async (
  path: string,
): Promise<string[]> => {
  return await readFileAndParse(path, trimAndSplitByNewline);
};
