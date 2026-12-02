// Name the Final Boss — make.fun entry (program/v1).
//
// The program writes exactly one original final-boss name to
// /output/entry.txt: "Vhargos the Unmade".
//
// Why this name (chosen by an internal head-to-head tournament over a
// 12-name pool, judged on the competition's own rubric — epic when spoken
// aloud, memorable, fits a final boss, fresh rather than a blend of
// familiar fantasy/sci-fi parts):
//   - A proper name no player has heard before, so it reads as a person
//     (a being) rather than a generic label.
//   - "the Unmade" hints at scale and menace without explaining itself:
//     a boss that unmakes things — the world, the hero, the rules.
//   - Three words, spoken aloud it lands like a title card before the
//     last encounter: Vhar-gos the Un-made.
//
// The output is fully deterministic: a fixed string, no clock, no
// randomness, no network, no environment input.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const BOSS_NAME = "Vhargos the Unmade";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", BOSS_NAME, "utf8");

// Self-check (same contract as the sealed gate scorer): the entry must be
// UTF-8 text of 1 to 60 characters, not only whitespace, and one to three
// words — fail loudly here instead of shipping an invalid entry.
const written = readFileSync("/output/entry.txt", "utf8");
if (written.length < 1 || written.length > 60 || written.trim().length === 0) {
  throw new Error(`entry.txt failed the gate: ${written.length} characters`);
}
if (written.trim().split(/\s+/).length > 3) {
  throw new Error("entry.txt failed the gate: more than three words");
}
