/**
 * Entry for "The Easiest Bounty in the World".
 * The gate wants exactly one word; this emits it into entry.txt.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const chosenWord = "defenestration";

// Gate guard: exactly one word — no spaces, no punctuation tricks.
// The whole joke dies if a stray second token sneaks in.
function assertSingleWord(text: string): void {
  if (!/^[A-Za-z]+$/.test(text)) {
    throw new Error(`entry must be one plain word, got: ${text}`);
  }
}
assertSingleWord(chosenWord);

const destination = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(destination, { recursive: true });
writeFileSync(join(destination, "entry.txt"), `${chosenWord}\n`, "utf8");
process.stdout.write(`entry.txt written (${chosenWord.length} characters)\n`);
