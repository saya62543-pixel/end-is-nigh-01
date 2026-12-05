// The End Is Nigh: Funniest Doomsday Prediction.
// Writes one doomsday prediction line to /output/entry.txt.
// Node 22, standard library only. Deterministic: same bytes on every run.
import * as fs from "node:fs";
import * as path from "node:path";

const TEXT =
  "March 14, 2032: the world ends when mathematicians finally compute the last digit of pi and the universe, out of digits, blue-screens.";

const outDir = "/output";
const outFile = path.join(outDir, "entry.txt");

// Gate: the entry must be UTF-8 text of 1-200 characters, not only whitespace.
// Rejecting a bad text here keeps a broken entry from ever being written.
if (TEXT.length < 1 || TEXT.length > 200 || TEXT.trim().length === 0) {
  throw new Error("entry text must be 1-200 characters and not only whitespace");
}

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(outFile, TEXT, "utf8");
