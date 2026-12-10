// Phone Dies at 1% — one line about the moment a phone dies at 1% battery.
// Writes the line to /output/entry.txt. Deterministic: same bytes on every run.
import { mkdirSync, writeFileSync } from "node:fs";

const JOKE =
  "At 1% my phone typed 'goodbye' one letter per second, like it was paying by the letter, then died before the full stop.";

// Self-check against the kit gate: 1–140 characters, not only whitespace.
const chars = [...JOKE].length;
if (chars < 1 || chars > 140 || JOKE.trim().length === 0) {
  throw new Error(`joke is ${chars} chars, outside the 1–140 gate`);
}

// /output is bind-mounted by the grader: create it if missing, never delete it.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");
