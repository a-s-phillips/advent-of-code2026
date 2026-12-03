import path from "node:path";
import { runProgram } from "./solution";

const data = await Bun.file(path.join(import.meta.dir, "./input")).text();

console.log(runProgram(data.trim()));
