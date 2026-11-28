// makefun-x-reposts-02 entry program.
// The entry itself is a set of posts on X; this program's one job is to hand
// the list of those posts to the house by copying POSTS.json, which lives
// beside this file in the repository, into the output directory the grader
// points at. It validates the list's shape first so a malformed file fails
// loudly here instead of silently at the gate.
//
// Standard library only, no network. Runs on Node 22+ (runs .ts as-is).

import {
  existsSync,
  mkdirSync,
  readFileSync,
  renameSync,
  writeFileSync,
} from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Resolve the repository from this file's own directory, never from the
// caller's working directory; MAKEFUN_BOT_DIR may override it when the
// harness sets it.
const repoDir =
  process.env.MAKEFUN_BOT_DIR ?? dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const postsPath = join(repoDir, "POSTS.json");
if (!existsSync(postsPath)) {
  console.error(`POSTS.json not found in repository dir: ${repoDir}`);
  process.exit(1);
}

const raw = readFileSync(postsPath, "utf8");
let parsed: unknown;
try {
  parsed = JSON.parse(raw);
} catch (err) {
  console.error(`POSTS.json is not valid JSON: ${(err as Error).message}`);
  process.exit(1);
}

const posts = (parsed as { posts?: unknown }).posts;
if (!Array.isArray(posts) || posts.length < 1 || posts.length > 15) {
  console.error(
    `POSTS.json must hold a "posts" list of 1 to 15 addresses, got: ${raw.slice(0, 120)}`,
  );
  process.exit(1);
}

// Each address must be an X post address: x.com or twitter.com, then either
// <handle>/status/<id> or the /i/web/status/<id> form, the id digits only.
const addressRe =
  /^https:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\/(?:[^/]+\/status|i\/web\/status)\/(\d+)\/?([?#].*)?$/;

// The house reads a post named twice, in any form of its address, only once,
// so dedupe by post id here and hand in the clean list, first form winning.
const seen = new Set<string>();
const clean: string[] = [];
for (const item of posts) {
  const match = typeof item === "string" ? addressRe.exec(item) : null;
  if (!match) {
    console.error(`Not an X post address: ${String(item)}`);
    process.exit(1);
  }
  if (!seen.has(match[3])) {
    seen.add(match[3]);
    clean.push(item as string);
  }
}

mkdirSync(outDir, { recursive: true });
const target = join(outDir, "POSTS.json");
// Write to a sibling temp file and rename, so the output is never seen
// half-copied.
const tmp = join(outDir, ".POSTS.json.tmp");
writeFileSync(tmp, JSON.stringify({ posts: clean }, null, 2) + "\n");
renameSync(tmp, target);
console.log(
  `Copied ${clean.length} post address(es) to ${target}: ${[...seen].join(", ")}`,
);
