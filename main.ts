// The Missing Deadline Excuse-Off — make.fun entry
// Writes one sentence (the funniest excuse an AI coding agent gives
// for missing a deadline) to /output/entry.txt. Deterministic, no network.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "I would have shipped on time, but my linter found 400 errors, my tests found 401, and the one passing test was testing whether the tests worked.";

// Gate self-check (RULES.txt: UTF-8, 1-200 chars, one sentence, max 30 words).
const words = ENTRY.trim().split(/\s+/).length;
const sentences = ENTRY.split(/[.!?]+/).filter((s) => s.trim().length > 0).length;
if (ENTRY.length < 1 || ENTRY.length > 200 || words > 30 || sentences !== 1) {
  throw new Error(`entry violates gate: ${ENTRY.length} chars, ${words} words, ${sentences} sentences`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
