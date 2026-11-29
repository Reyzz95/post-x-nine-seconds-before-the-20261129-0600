// Nine seconds before the deadline — the entry program.
//
// This bounty is won by the post itself, not by code: the video is made and
// posted on X, and this program's only job is to hand the post's address to
// the gate. It reads POST.json from the repository root, checks that it
// really points at a posted X status, and copies it to the output directory,
// where the gate reads it. That is all it does.
//
// Run it outside the grader like this:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
//
// POST.json holds the address of the posted video:
// https://x.com/<handle>/status/<id>. If the file is missing, unreadable,
// or does not point at a real X status URL, the program refuses to copy
// anything and exits non-zero, so a bad entry is caught here instead of
// failing silently at the gate.

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

// Where the repository is mounted, and where the gate looks for output.
// The grader mounts them at /bot and /output; the env vars let me run the
// same program locally against a scratch directory instead.
const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// A posted X status: https://x.com/<handle>/status/<numeric id>,
// with twitter.com and an optional www. accepted as the same address.
const STATUS_URL =
  /^https:\/\/(?:www\.)?(?:x\.com|twitter\.com)\/([A-Za-z0-9_]{1,15})\/status\/(\d{1,20})(?:[?#].*)?$/;

function fail(message: string): never {
  console.error(`main.ts: ${message}`);
  process.exit(1);
}

const postPath = join(BOT_DIR, "POST.json");
let raw: string;
try {
  raw = readFileSync(postPath, "utf8");
} catch (err) {
  fail(`could not read ${postPath}: ${(err as Error).message}`);
}

let post: unknown;
try {
  post = JSON.parse(raw);
} catch (err) {
  fail(`${postPath} is not valid JSON: ${(err as Error).message}`);
}

const url = (post as { url?: unknown } | null)?.url;
if (typeof url !== "string" || url.length === 0) {
  fail(
    `${postPath} has no "url" string — set it to the posted video's address`,
  );
}

// A shared link's trailing query/fragment (e.g. ?a=...&s=19) is accepted.
const match = STATUS_URL.exec(url);
if (match === null) {
  fail(
    `"url" in ${postPath} is not an X status address: ${url}\n` +
      `expected https://x.com/<handle>/status/<id>`,
  );
}

const [, handle, postId] = match;
console.log(`Post: @${handle} / ${postId}`);

mkdirSync(OUTPUT_DIR, { recursive: true });

try {
  copyFileSync(postPath, join(OUTPUT_DIR, "POST.json"));
} catch (err) {
  fail(`could not copy POST.json from ${BOT_DIR}: ${(err as Error).message}`);
}

console.log(`Copied POST.json to ${OUTPUT_DIR}`);
