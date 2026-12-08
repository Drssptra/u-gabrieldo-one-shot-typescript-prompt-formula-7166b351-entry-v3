// One-Shot TypeScript Prompt Formula — make.fun entry (v3 rebuild).
// Prints the formula and writes the exact same text to entry.txt.

import * as fs from "node:fs";
import * as path from "node:path";

const ENTRY: string = [
  "ROLE: Senior TypeScript engineer; ship boring, correct code in one pass.",
  "TASK: Build [FEATURE] in [STACK: Node 22 + TS 5.x, ESM] so [USER] can [OUTCOME] when [TRIGGER]; inputs [INPUTS+SHAPES], outputs [OUTPUTS+SHAPES], out of scope [NON-GOALS].",
  "TYPING: strict:true, noImplicitAny, exactOptionalPropertyTypes. Ban any, as casts, @ts-ignore, non-null !. Parse every boundary value from unknown with [zod/valibot/guards]; narrow via discriminated unions, never assertion.",
  "ERRORS: Expected failure is a value: Result<T,E> with named codes for [EXPECTED FAILURES]; throw only for programmer bugs. Each catch logs once, then rethrows/converts; no empty catch.",
  "SHAPE: Pure core, thin I/O shell; inject clock/RNG/fetch — tests need no network or timers.",
  "TESTS: Unit test per branch/error code, fuzz every parser, one happy-path integration test; assert exact outputs, no snapshot-only coverage.",
  "GATE: Run [npm run build && npm run lint && npm test], paste real output, fix warnings — never suppress to go green.",
  "DELIVER: Diff summary, files changed, how to run, risks, and proof: failing test before, passing after. Ambiguous? State the assumption, proceed; never invent an unchecked API.",
  "VARIANTS: Bugfix: 'preserve public API; regression test fails on main first.' Refactor: 'behavior unchanged; tests pass unedited.' Migration: 'old+new paths tested; rollback is one flag.'",
].join("\n");

function guard(text: string): void {
  const chars = [...text].length;
  if (chars < 900 || chars > 1400) {
    throw new Error(`entry must be 900-1400 chars, got ${chars}`);
  }
  if (text.trim() !== text) {
    throw new Error("entry has leading or trailing whitespace");
  }
  for (const token of ["[FEATURE]", "strict", "noImplicitAny", "Result<T,E>", "GATE", "proof", "VARIANTS"]) {
    if (!text.includes(token)) {
      throw new Error(`entry is missing required element: ${token}`);
    }
  }
}

function main(): void {
  guard(ENTRY);
  const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  fs.mkdirSync(dir, { recursive: true });
  const entryPath = path.join(dir, "entry.txt");
  fs.writeFileSync(entryPath, Buffer.from(ENTRY, "utf8"));
  const written = fs.readFileSync(entryPath, "utf8");
  if (written !== ENTRY) {
    throw new Error("entry.txt does not match the entry text");
  }
  console.log(ENTRY);
}

main();
