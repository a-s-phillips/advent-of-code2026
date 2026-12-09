import { validateAndCalculateTotalDistance } from "./solution";

const data = await Bun.file(`${Bun.env.INPUT_DIR}/day2`).text();

console.log("part 1", validateAndCalculateTotalDistance(data.trim()));
