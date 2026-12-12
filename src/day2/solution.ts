export type Position = "r" | "o" | "y" | "g" | "b" | "v";

const robotPath: Position[] = ["r", "o", "y", "g", "b", "v"];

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

const calculateTotalDistance = (instructions: Position[]) => {
  let location: Position = "r";

  return instructions.reduce((cur, prev) => {
    const total = cur + calculateDistance(location, prev);
    location = prev;
    return total;
  }, 0);
};

const calculateLongestDistance = (
  result: Position[],
  remainder: Position[],
  total = 0,
) => {
  if (remainder.length === 0) {
    return { instructions: result.slice(1), total };
  }

  const location = result[result.length - 1];
  if (!location) {
    throw new Error("result cannot be an empty array");
  }

  const shiftAmount = robotPath.indexOf(location);
  const shifted =
    shiftAmount === 0
      ? robotPath
      : robotPath
          .slice(shiftAmount, robotPath.length)
          .concat(robotPath.slice(0, shiftAmount));
  const newPath = [location].concat(shifted.slice(1).toReversed());

  for (const [i, candidate] of newPath.entries()) {
    const candidateIndex = remainder.indexOf(candidate);
    if (candidateIndex !== -1) {
      return calculateLongestDistance(
        result.concat([candidate]),
        remainder
          .slice(0, candidateIndex)
          .concat(remainder.slice(candidateIndex + 1)),
        total + (6 - i),
      );
    }
  }
};

export const validateAndCalculateTotalDistance = (
  instructions: string,
): number => calculateTotalDistance(splitAndValidateInstructions(instructions));

export const validateAndCalculateLongestDistance = (instructions: string) => {
  const answer = calculateLongestDistance(
    ["r"],
    splitAndValidateInstructions(instructions),
  );
  if (!answer) {
    throw new Error("No answer returned from calculateLongestDistance");
  }
  return answer;
};
