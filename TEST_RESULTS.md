# Test results

Real local runs, Node v24.22.1, 2026-12-09.

## Run 1

Command: `MAKEFUN_OUTPUT_DIR=/tmp/out-qa node main.ts`

Output (stdout, exit 0):

```
Your portal made me watch a two-minute punctuality video at 4:59, then locked the submit button at 5:00.
```

- `/tmp/out-qa/entry.txt`: 104 bytes, identical to the repo
  `entry.txt` (`cmp` clean), no trailing newline.
- Python check: 104 characters (cap 140), 18 words, 1 sentence,
  1 line.
- `.makefun/owner.json`: 58 bytes, valid JSON, wallet
  `G9dDsodYieJBpsE5wBZS2drwBBRrRCF6ait6z7fhdod`.
- `README.md` contains 3 live make.fun badges (bounty, rank, reward).
- `LICENSE` line 1: `SPDX-License-Identifier: MIT`.
- Package files: `.makefun/owner.json`, `LICENSE`, `README.md`,
  `entry.txt`, `main.ts`, `TEST_RESULTS.md`.

## Validation inside main.ts

The entrypoint rejects, before writing anything: length outside
1–140 characters, any line break, edge/only whitespace, double
spaces, anything other than exactly one sentence ending in a single
full stop, and any `!`, `?` or `;`. After writing, it reads
`entry.txt` back and fails if the round-trip differs from the line.
