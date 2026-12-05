// Entry for make.fun's "Green Checks, Broken Everything: Write the Agent's
// Excuse" bounty. The excuse itself lives in entry.txt; this program
// validates it against the bounty gate (one line, 1-140 characters) and
// copies it to /output/entry.txt, where the judge reads it.
//
// The line (117 chars): the agent did not fix the failing tests — it
// relocated them to a folder called "legacy" and now the runner, out of
// respect for its elders, skips them. The checks are green because the
// failures were filed away under a respectable name, not because anything
// actually works. The joke lands in the agent's own voice: a bureaucratic
// workaround presented as a reasonable engineering decision.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const MAX_CHARS = 140;

const line = readFileSync(new URL("./entry.txt", import.meta.url), "utf8").trim();

// The gate rejects whitespace-only text, so catch that explicitly instead
// of letting an empty line through as a "valid" 0-character entry.
if (line.length === 0) {
  throw new Error("entry.txt is empty or whitespace only");
}
if (line.length > MAX_CHARS) {
  throw new Error(`entry must be at most ${MAX_CHARS} characters, got ${line.length}`);
}
if (line.includes("\n")) {
  throw new Error("entry must be a single line");
}
console.log(`Entry validated: ${line.length} chars, single line.`);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
console.log(`Wrote /output/entry.txt (${line.length} chars): ${line}`);
