# noctivagant

[![make.fun · u-pad1221-the-easiest-bounty-in-the-world-e131fe1b](https://make.fun/badge/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b.svg)](https://make.fun/bounty/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b?utm_source=github&utm_medium=readme&utm_campaign=u-pad1221-the-easiest-bounty-in-the-world-e131fe1b)
[![rank](https://make.fun/badge/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b/Sream2/oneliner-one-word/rank.svg)](https://make.fun/bounty/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-pad1221-the-easiest-bounty-in-the-world-e131fe1b)
[![reward](https://make.fun/badge/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b/Sream2/oneliner-one-word/reward.svg)](https://make.fun/bounty/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b?utm_source=github&utm_medium=readme&utm_campaign=u-pad1221-the-easiest-bounty-in-the-world-e131fe1b)

This repository holds a fresh attempt at "The Easiest Bounty in the World," a make.fun challenge whose entire deliverable is exactly one word.

The earlier try used "defenestration," but another entrant had already claimed that same text, so it was set aside as a duplicate. Rather than resubmit something doomed to clash, this version starts again with a different selection.

That selection is "noctivagant," meaning wandering at night. A check against the entries visible at the time found no other use of it, so it avoids a repeat collision while still offering a word worth discovering.

## How to run

The program lives in `main.ts` and targets Node 22 with no outside packages. Running it writes the chosen word into `entry.txt`, placed in the directory given by `MAKEFUN_OUTPUT_DIR`, or in `/output` when that variable is absent.

```sh
MAKEFUN_OUTPUT_DIR=/tmp/ow-out node main.ts
cat /tmp/ow-out/entry.txt
```

## Contents

- `main.ts` — code that generates the output
- `LICENSE` — MIT terms
- `.makefun/owner.json` — record linking the entry to its owner
