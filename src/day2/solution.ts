type Position = "r" | "o" | "y" | "g" | "b" | "v";

const robotPath = {
  r: 0,
  o: 1,
  y: 2,
  g: 3,
  b: 4,
  v: 5,
};

export const calculateDistance = (
  origin: Position,
  destination: Position,
): number => {
  const diff = robotPath[destination] - robotPath[origin];
  if (diff < 0) {
    return 6 + diff;
  }
  return diff === 0 ? 6 : diff;
};

const validateProgram = (strings: string[]): Position[] => {
  for (const [nextLocationIndex, x] of Object.entries(strings)) {
    if (
      x !== "r" &&
      x !== "o" &&
      x !== "y" &&
      x !== "g" &&
      x !== "b" &&
      x !== "v"
    ) {
      throw new Error(
        `Instruction set contains invalid character ${x} at index ${nextLocationIndex}`,
      );
    }
  }
  return strings as Position[];
};

const calculateTotalDistance = (instructions: Position[]) => {
  let location: Position = "r";

  return instructions.reduce((cur, prev) => {
    const total = cur + calculateDistance(location, prev);
    location = prev;
    return total;
  }, 0);
};

export const runProgram = (program: string): number => {
  const splitProgram = program.split("");
  const instructions = validateProgram(splitProgram);
  return calculateTotalDistance(instructions);
};
