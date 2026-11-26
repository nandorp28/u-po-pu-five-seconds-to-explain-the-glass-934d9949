import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Three seconds ago the dog sneezed, I ducked behind the vase, and the glass panicked and threw itself off the table.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} chars to /output/entry.txt`);
