// The Most Honest Loading Message Ever Written
// Writes one honest loading message to /output/entry.txt (UTF-8, one line, 1-160 chars).
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Deploying your build. The old version is still running, and we are both pretending it will leave quietly.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);
