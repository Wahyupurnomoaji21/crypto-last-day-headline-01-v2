// The Headline From Crypto's Last Day — v2 entry for make.fun.
//
// The joke: the grift outlives the asset. Crypto is dead, the last
// Bitcoin changes hands for nothing — and before the ink is dry it
// is back on the market at six figures. That is the whole headline:
// a news clause, a semicolon, then a deck that lands the punchline
// without explaining it. A real newspaper hed never explains its
// own joke, and neither does this one.
//
// Gate rules (enforced below before anything is written):
//   - exactly one line, no line breaks, not only whitespace
//   - between 1 and 200 characters, counted as code points
//   - written to $MAKEFUN_OUTPUT_DIR/entry.txt, UTF-8, no trailing
//     newline — the file IS the headline, nothing else.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY =
  "Crypto Dies; Last Bitcoin Sells for $0.00, Immediately Relisted at $100,000";

const LIMITS = { min: 1, max: 200 } as const;

const OUTPUT_NAME = "entry.txt";

function fail(message: string): never {
  throw new Error(`headline rejected: ${message}`);
}

function assertSingleLine(text: string): void {
  const length = [...text].length;
  if (length < LIMITS.min || length > LIMITS.max) {
    fail(`needs ${LIMITS.min}-${LIMITS.max} characters, got ${length}`);
  }
  if (text.trim() === "") {
    fail("must not be only whitespace");
  }
  if (/[\r\n]/.test(text)) {
    fail("must be a single line");
  }
}

function outputDir(): string {
  const envDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (envDir !== undefined && envDir.trim() !== "") {
    return envDir;
  }
  // Never a relative path: the grader runs this program from another
  // directory, so the fallback is anchored to this file's location.
  return join(dirname(fileURLToPath(import.meta.url)), "output");
}

function run(): void {
  const headline = ENTRY.trim();
  assertSingleLine(headline);
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  const target = join(dir, OUTPUT_NAME);
  writeFileSync(target, headline, "utf8");
  // Read the file back: the grader reads exactly what was written,
  // so a mismatch here must fail loudly instead of passing silently.
  const written = readFileSync(target, "utf8");
  if (written !== headline) {
    fail("written entry does not match the headline");
  }
  console.log(headline);
}

run();
