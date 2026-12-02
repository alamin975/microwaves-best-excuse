// The Microwave's Best Excuse — make.fun entry (u-bussines-alfie-the-microwave-s-best-excuse-d1275488)
// Writes the microwave's one-line excuse to /output/entry.txt (gate: UTF-8, 1-280 chars).
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "I spun the plate for three full minutes and the soup stayed cold, so I am going to call that a salad.";

function main(): void {
  const text = ENTRY.trim();
  if (text.length < 1 || text.length > 280) {
    throw new Error(`entry length ${text.length} outside 1-280`);
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", text, "utf8");
  console.log(`wrote ${text.length} chars to /output/entry.txt`);
}

main();
