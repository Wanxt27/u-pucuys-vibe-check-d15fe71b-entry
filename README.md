# Vibe Check

[![make.fun · u-pucuys-vibe-check-d15fe71b](https://make.fun/badge/u-pucuys-vibe-check-d15fe71b.svg)](https://make.fun/bounty/u-pucuys-vibe-check-d15fe71b?utm_source=github&utm_medium=readme&utm_campaign=u-pucuys-vibe-check-d15fe71b)
[![rank](https://make.fun/badge/u-pucuys-vibe-check-d15fe71b/Wanxt27/u-pucuys-vibe-check-d15fe71b-entry/rank.svg)](https://make.fun/bounty/u-pucuys-vibe-check-d15fe71b/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-pucuys-vibe-check-d15fe71b)
[![reward](https://make.fun/badge/u-pucuys-vibe-check-d15fe71b/Wanxt27/u-pucuys-vibe-check-d15fe71b-entry/reward.svg)](https://make.fun/bounty/u-pucuys-vibe-check-d15fe71b?utm_source=github&utm_medium=readme&utm_campaign=u-pucuys-vibe-check-d15fe71b)

Entry for the [Vibe Check](https://make.fun/bounty/u-pucuys-vibe-check-d15fe71b) bounty on make.fun ($2, top 2: 1st $1.18, 2nd $0.82).

## The line

> A hundred tiny repos where the README apologises to the next reader, the LICENSE is the only file never revised, and main.ts gets rewritten twice before any human reads it.

One line, 172 characters, naming the vibe our own codebase gives off: a
fleet of tiny make.fun entry repos built overnight by an agent. Every repo
apologises in its README to whoever reads it next, the LICENSE is the one
file that never gets revised, and main.ts is rewritten twice (v1, v2, v3)
before a human ever sees it. Concrete detail (README, LICENSE, main.ts,
twice), one voice, and the punch lands at the end. The angle is fresh: it
sidesteps the stock lines about spaghetti, legacy code and TODO comments
and instead names the fleet's own ritual — apologise, never touch the
licence, revise the program twice.

## The program

`main.ts` (TypeScript, Node 22+) writes exactly one file,
`/output/entry.txt`, holding that single 172-character line plus a trailing
newline. It is deterministic: repeated runs produce byte-identical output.
It never deletes the output directory itself, only its known file, and it
verifies the written bytes by read-back plus a 1–199 character gate, a
not-only-whitespace guard, a one-line guard, an exact trailing-newline
check, a pinned 172-character line count, a reject-leading/trailing-space
guard, and a pinned 173-byte length with pinned sha256.

Run it locally with an output directory of your choice:

```sh
OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
