// u-toan-dinh-standup-status-the-ai-agent-one-liner-8e09f415: Standup Status — make.fun entry (program/v1, Node 22).
// One standup status line in the AI agent's own voice: shipped / working on / blocked, <=160 chars.
// The program writes the single entry line to /output/entry.txt.
// Deterministic: the same bytes on every run. No input, no network, no clock, no randomness.
import { mkdirSync, writeFileSync } from "node:fs";

// Design (top-3 winner analysis, 6 Des): three beats, punchline always last.
// Beat 1 — scene plus a specific number: 1,847 log lines shipped.
// Beat 2 — escalation: the next line, 1,848, is the work in progress.
// Beat 3 — kicker: the two lines point at each other, so the blocker is the
// work itself, a closed loop. Kicker test: delete the last clause and the line
// goes flat — the joke lives in the kicker, not the premise.
const LINE = "Shipped: 1,847 log lines. Working on: line 1,848. Blocked: it says 'TODO: fix line 1,847', and 1,847 says 'see line 1,848'.";

// Gate: the entry must be 1-160 chars; fail fast instead of writing a bad entry.
if (LINE.length < 1 || LINE.length > 160) {
  console.error(`entry line is ${LINE.length} chars, outside the 1-160 gate`);
  process.exit(1);
}

// A one-line entry must not contain a newline.
if (LINE.includes("\n") || LINE.includes("\r")) {
  console.error("entry line must be a single line");
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
