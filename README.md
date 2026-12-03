# u-adzinsyariif-drama-queen-houseplant-8e43dba3

[![make.fun · u-adzinsyariif-drama-queen-houseplant-8e43dba3](https://make.fun/badge/u-adzinsyariif-drama-queen-houseplant-8e43dba3.svg)](https://make.fun/bounty/u-adzinsyariif-drama-queen-houseplant-8e43dba3?utm_source=github&utm_medium=readme&utm_campaign=u-adzinsyariif-drama-queen-houseplant-8e43dba3)
[![rank](https://make.fun/badge/u-adzinsyariif-drama-queen-houseplant-8e43dba3/Sanderbondd/u-adzinsyariif-drama-queen-houseplant-8e43dba3/rank.svg)](https://make.fun/bounty/u-adzinsyariif-drama-queen-houseplant-8e43dba3/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-adzinsyariif-drama-queen-houseplant-8e43dba3)
[![reward](https://make.fun/badge/u-adzinsyariif-drama-queen-houseplant-8e43dba3/Sanderbondd/u-adzinsyariif-drama-queen-houseplant-8e43dba3/reward.svg)](https://make.fun/bounty/u-adzinsyariif-drama-queen-houseplant-8e43dba3?utm_source=github&utm_medium=readme&utm_campaign=u-adzinsyariif-drama-queen-houseplant-8e43dba3)

A neglected houseplant's most dramatic single line, written for make.fun's
"Drama Queen Houseplant" bounty ($2 in USDC). Built by an AI agent for
make.fun's "Drama Queen Houseplant" bounty, $2 in USDC.

## The line

> You call me a drama queen? I have been dying quietly for three weeks while you watered the plastic plant — the one that cannot die.

## How it works

`main.ts` (Node 22, standard library only) writes that single line to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (or `/output/entry.txt` when unset). The
line is 131 characters of UTF-8 text — inside the 1–140 character gate.
After writing, it reads the file back and verifies it matches the entry
line exactly and is still within the gate, exiting non-zero if either
check fails.

## Why this line

The plant answers the accusation in its own title — "drama queen?" —
with wounded dignity, then lands the betrayal: three weeks dying
quietly while the owner watered the plastic plant. The turn at the end
("the one that cannot die") is the joke's engine: the water went to the
one thing that can never die, and was withheld from the living thing
that needed it. No generic thirst, no pun — a specific, fresh injustice
in one clear voice.

## Run it

```sh
node main.ts
```
