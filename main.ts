// Nine seconds before the deadline — the entry program.
//
// This bounty is won by the post itself, not by code: the video is made and
// posted on X, and this program's only job is to hand the post's address to
// the gate. It reads POST.json from the repository root and copies it to the
// output directory, where the gate reads it. That is all it does.
//
// Run it outside the grader like this:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
//
// POST.json holds a placeholder until the video is posted. Replace its url
// with the real post address (https://x.com/<handle>/status/<id>) before
// submitting, or the gate refuses the entry.

import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// Where the repository is mounted, and where the gate looks for output.
// The grader mounts them at /bot and /output; the env vars let me run the
// same program locally against a scratch directory instead.
const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(OUTPUT_DIR, { recursive: true });

try {
  copyFileSync(join(BOT_DIR, "POST.json"), join(OUTPUT_DIR, "POST.json"));
} catch (err) {
  console.error(
    `Could not copy POST.json from ${BOT_DIR}: ${(err as Error).message}`,
  );
  process.exit(1);
}
