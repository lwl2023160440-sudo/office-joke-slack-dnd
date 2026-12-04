import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const joke =
  "My favorite Slack status these days: “Do Not Disturb — actively dodging the teammate who insists their question will only take 2 minutes.”";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Self-check: the entry must be a single non-blank line of 1-200 chars.
const charCount = [...joke].length;
if (charCount < 1 || charCount > 200) {
  console.error(`Invalid joke length: ${charCount} characters (must be 1-200).`);
  process.exit(1);
}
if (joke.includes("\n") || joke.includes("\r")) {
  console.error("Invalid joke: must be a single line (no line breaks).");
  process.exit(1);
}
if (joke.trim().length === 0) {
  console.error("Invalid joke: must not be blank.");
  process.exit(1);
}
console.log(`Joke OK: ${charCount} characters.`);

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), joke, "utf8");
