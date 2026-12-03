// Sell a Comb to a Bald Man in One Line
// Writes the chosen sales line to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Deterministic: the same bytes on every run (no randomness, no clock).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Mike, at 7:13 this morning your scalp blinded three pigeons — $9 for this comb, and by 7:14 you'll have a side part worth squinting at.";

// Gate self-check (RULES.txt): entry.txt must be UTF-8 text of 1-199
// characters, not only white space. Fail loudly instead of writing junk.
const chars = [...LINE].length;
if (chars < 1 || chars > 199 || /^\s*$/.test(LINE)) {
  throw new Error(`entry line fails gate: ${chars} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
