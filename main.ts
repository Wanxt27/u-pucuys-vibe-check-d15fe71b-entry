// Vibe Check — make.fun entry (program/v1, non-STRICT).
//
// Writes one funny, specific line naming the vibe our own codebase gives
// off: a fleet of tiny make.fun entry repos where the README apologises to
// the next reader, the LICENSE is the only file never revised, and main.ts
// gets rewritten twice before any human reads it.
//
// Deterministic: repeated runs write byte-identical output. The program
// never deletes the output directory itself, only its known file, and it
// verifies the written bytes by read-back: 1-199 character gate, a
// not-only-whitespace guard, a pinned 172-character line count, and a
// pinned 173-byte length with pinned sha256.
import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "A hundred tiny repos where the README apologises to the next reader, the LICENSE is the only file never revised, and main.ts gets rewritten twice before any human reads it.";
const EXPECTED_CHARS = 172;
const EXPECTED_BYTES = 173;
const EXPECTED_SHA256 =
  "8d2a61b456bdae10433f493e6ac317f51bb9c48d868ee7128b32abe5cbb19f63";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");

// Remove only our known file, never the output directory itself.
rmSync(outPath, { force: true });
writeFileSync(outPath, LINE + "\n", "utf-8");

// Verify by read-back.
const bytes = readFileSync(outPath);
const text = bytes.toString("utf-8");
if (text.includes("\n", text.indexOf("\n") + 1) || !text.endsWith("\n")) {
  throw new Error("entry.txt must hold exactly one line plus one newline");
}
const line = text.slice(0, -1);
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry line must be a single line");
}
if (line.length < 1 || line.length > 199) {
  throw new Error(`entry line must be 1-199 chars, got ${line.length}`);
}
if (line.trim().length === 0) {
  throw new Error("entry line must not be only whitespace");
}
if (line !== line.trim()) {
  throw new Error("entry line must not start or end with a space");
}
if (line.length !== EXPECTED_CHARS) {
  throw new Error(`expected ${EXPECTED_CHARS} chars, got ${line.length}`);
}
if (bytes.length !== EXPECTED_BYTES) {
  throw new Error(`expected ${EXPECTED_BYTES} bytes, got ${bytes.length}`);
}
const digest = createHash("sha256").update(bytes).digest("hex");
if (digest !== EXPECTED_SHA256) {
  throw new Error(`sha256 mismatch: ${digest}`);
}
console.log(`wrote ${outPath} (${line.length} chars, sha256 ${digest})`);
