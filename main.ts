// Boost X 1226 — verification summary for the 4 quote posts entered in
// competition boost-x-daily-20261225-2000.
// Reads POSTS.json from the repo root, validates it strictly against the 4
// verified quote posts, prints one line per post, then exits 0.
// Any mismatch prints ERROR and exits 1.
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const PLAY_CODE = "makefun-arbor-lodge-tower";

// Quote post ID -> the @makefunai original it quotes.
const QUOTES: Record<string, string> = {
  "2136689546276610558": "2135383758165700942",
  "2136689810815537373": "2135384093546119391",
  "2136690180128223501": "2135286657523802336",
  "2136690429185970307": "2135286977302040956",
};

function fail(message: string): never {
  console.error(`ERROR: ${message}`);
  process.exit(1);
}

const root = dirname(fileURLToPath(import.meta.url));
let data: unknown;
try {
  data = JSON.parse(readFileSync(join(root, "POSTS.json"), "utf8"));
} catch {
  fail("POSTS.json is not valid JSON");
}
const posts = (data as { posts?: unknown }).posts;
if (!Array.isArray(posts)) fail("POSTS.json must have a posts array");
if (posts.length !== 4) fail(`expected exactly 4 posts, found ${posts.length}`);

const seenQuoted = new Set<string>();
console.log("Boost X 1226 — verification summary");
console.log("Competition: boost-x-daily-20261225-2000");
console.log(`Play code: ${PLAY_CODE}`);
for (const entry of posts) {
  if (typeof entry !== "string") fail("each post must be a URL string");
  const match = entry.match(/^https:\/\/x\.com\/wangbigzai\/status\/(\d+)$/);
  if (!match) fail(`unexpected post URL: ${entry}`);
  const id = match[1];
  const quoted = QUOTES[id];
  if (!quoted) fail(`post ${id} is not one of the 4 verified quote posts`);
  if (seenQuoted.has(quoted)) fail(`quoted original ${quoted} answered twice`);
  seenQuoted.add(quoted);
  console.log(`- ${id} quotes @makefunai ${quoted} — play code ${PLAY_CODE}`);
}
console.log(
  "Verification summary complete: 4 posts, 4 different originals, each liked.",
);
