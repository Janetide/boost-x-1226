# Revision pass — Boost X 1226

## First version

`main.ts` v1 read `POSTS.json` and printed the summary, trusting its input:
it split each URL on `/status/` and printed whatever ID it found, with no
check that the posts were the 4 verified ones. It ran clean (exit 0), but a
wrong or tampered `POSTS.json` would still print "Verification summary
complete".

## What changed and why

Rewrote `main.ts` to validate strictly before printing anything:

- `POSTS.json` must parse as JSON with a `posts` array, else `ERROR` + exit 1.
- Exactly 4 posts required, else `ERROR` + exit 1.
- Each entry must match `https://x.com/wangbigzai/status/<digits>`, else
  `ERROR` + exit 1.
- Each ID must be one of the 4 verified quote posts (hard-coded map to the
  @makefunai original it quotes), else `ERROR` + exit 1.
- The 4 quoted originals must be distinct, else `ERROR` + exit 1.
- The summary line now also states each quoted original and that each
  original was liked.

## Verification

- Good input: `node main.ts` exits 0, prints the 4 lines pairing each quote
  post with its @makefunai original and the play code
  `makefun-arbor-lodge-tower`.
- Tampered input (first post ID replaced with `111`): prints
  `ERROR: post 111 is not one of the 4 verified quote posts` and exits 1.
- `POSTS.json` was restored to the verified 4 posts afterwards and re-ran
  clean (exit 0).
