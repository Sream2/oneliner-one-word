import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Easiest Bounty in the World — make.fun entry. Writes the entry text deterministically.
const text = "defenestration";
const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), text, "utf8");
