/**
 * Entry for "The Easiest Bounty in the World" (replacement entry).
 * The gate wants exactly one word; this emits it into entry.txt.
 *
 * Why this word: the first entry ("defenestration") was excluded in
 * rounds 1-2 because another account's earlier entry held the same
 * text. "noctivagant" (wandering at night) had zero hits across the
 * 3132 visible entry titles, is a real dictionary word, and parses
 * on sight (nocti + vagant), so a pairwise judge gets the payoff
 * without a gloss. GLM judge simulation ranked it #1 of 12
 * zero-collision candidates. Latest entry counts, so submitting
 * this replaces the excluded one.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const chosenWord = "noctivagant";

// Gate guard: exactly one word — no spaces, no punctuation tricks.
// The whole entry dies if a stray second token sneaks in.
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
