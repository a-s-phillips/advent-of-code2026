type Position = "r" | "o" | "y" | "g" | "b" | "v";

const robotPath: Position[] = ["r", "o", "y", "g", "b", "v"];

export const calculateDistance = (
  origin: Position,
  destination: Position,
): number => {
  const diff = robotPath.indexOf(destination) - robotPath.indexOf(origin);
  if (diff < 0) {
    return 6 + diff;
  }
  return diff === 0 ? 6 : diff;
};

const splitAndValidateInstructions = (instructions: string): Position[] => {
  const splitInstructions = instructions.split("");
  for (const [nextLocationIndex, x] of Object.entries(splitInstructions)) {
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
  return splitInstructions as Position[];
};

const calculateTotalDistance = (instructions: Position[]) => {
  let location: Position = "r";

  return instructions.reduce((cur, prev) => {
    const total = cur + calculateDistance(location, prev);
    location = prev;
    return total;
  }, 0);
};

export const validateAndCalculateTotalDistance = (
  instructions: string,
): number => calculateTotalDistance(splitAndValidateInstructions(instructions));
