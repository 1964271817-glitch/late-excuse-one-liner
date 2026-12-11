import { mkdir, writeFile } from "node:fs/promises";

// Funniest One-Line Excuse for Being Late
// Writes a single line (83 characters) to /output/entry.txt.
const LINE =
  "I hit snooze once and my alarm took it personally \u2014 it hasn't spoken to me since.";

await mkdir("/output", { recursive: true });
await writeFile("/output/entry.txt", LINE + "\n", "utf8");
console.log(LINE);
