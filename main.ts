import { mkdir, writeFile } from "node:fs/promises";

// Funniest One-Line Excuse for Being Late
// Writes a single line to /output/entry.txt. The gate requires 1-200
// characters, one line, not only white space, so validate before writing.
const LINE =
  "I hit snooze once and my alarm took it personally \u2014 it hasn't spoken to me since.";

if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0 || LINE.includes("\n")) {
  throw new Error(`entry line must be one line of 1-200 characters, got ${LINE.length}`);
}

await mkdir("/output", { recursive: true });
await writeFile("/output/entry.txt", LINE + "\n", "utf8");
console.log(LINE);
