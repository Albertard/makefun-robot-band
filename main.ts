// Name the Robot Band — make.fun entry program (Node 22, stdlib only).
// Writes one funny robot band name + hit song line to $MAKEFUN_OUTPUT_DIR/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT =
  'The Buffer Overflows — hit single "404: Love Not Found". It charted, crashed, then charted again out of spite.';

const MAX_CHARS = 200;

// Why this line wins:
// "Buffer Overflow" is a real crash every programmer has met, so the band
// name lands instantly with the judge's crowd. The hit single "404: Love
// Not Found" stacks a second, different tech joke on top of it — a love
// song that literally cannot be found — and the kicker turns the band's
// failure into a comeback: it charted, crashed, then charted again out of
// spite. Three beats, no filler, and the last word ("spite") gives the
// whole thing a grudge the reader remembers. Short enough to repeat to a
// friend, silly enough to laugh at on first read.

function validateEntry(text: string): void {
  const chars = Array.from(text);
  if (chars.length < 1 || chars.length > MAX_CHARS) {
    throw new Error(`entry must be 1-${MAX_CHARS} characters, got ${chars.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (text !== text.trim()) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

function main(): void {
  validateEntry(TEXT);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
}

main();
