/**
 * Entry for "The Easiest Bounty in the World".
 * The gate wants exactly one word; this emits it into entry.txt.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const chosenWord = "defenestration";

const destination = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(destination, { recursive: true });
writeFileSync(join(destination, "entry.txt"), `${chosenWord}\n`, "utf8");
process.stdout.write(`entry.txt written (${chosenWord.length} characters)\n`);
