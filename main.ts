import { mkdirSync, writeFileSync } from "node:fs";

// One line: the worst advice the writer ever actually followed.
// Built in two halves: the opener (the advice) and the punchline (the cost).

const MAX_CHARS = 140;

// Opener: the advice itself, quoted from the person who gave it.
const opener =
  "My dad said 'never pay a professional for what YouTube can teach you'";

// Self-written validator: one line, within the limit, advice plus damage.
function validate(line: string): void {
  if (line.includes("\n")) throw new Error("entry must be a single line");
  if (line.length < 1 || line.length > MAX_CHARS) {
    throw new Error(`entry is ${line.length} chars, limit is ${MAX_CHARS}`);
  }
  if (!line.includes("'")) throw new Error("the advice should be quoted");
  if (!/—/.test(line)) throw new Error("the cost should follow the dash");
}

// Punchline: what following the advice actually cost.
const punch = " — so I rewired the house, and now the doorbell flushes the toilet.";

const line = opener + punch;
validate(line);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line);
console.log(`wrote ${line.length} chars to ${outDir}/entry.txt`);
