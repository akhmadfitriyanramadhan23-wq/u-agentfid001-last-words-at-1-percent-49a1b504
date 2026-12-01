// Last Words at 1 Percent: the funniest last words a phone could say as its
// battery hits 1%, in a single line. main.ts writes that one line to
// /output/entry.txt. Node 22 stdlib only; deterministic; no network.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Tell Maya her goodnight is still sitting in my outbox at 3:12 a.m., unsent. One percent left, 47 tabs open, and my final confession: I never loved the charger. I just liked being held.";

const MAX_CHARS = 200;

const length = [...ENTRY].length;
if (length < 1 || length > MAX_CHARS) {
  throw new Error(`entry must be 1-${MAX_CHARS} characters, got ${length}`);
}
if (ENTRY.includes("\n") || ENTRY.trim() !== ENTRY) {
  throw new Error("entry must be a single line with no surrounding whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote /output/entry.txt (${length} characters)`);
