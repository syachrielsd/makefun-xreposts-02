# Entry notes — makefun-x-reposts-02

This repository is the entry for make.fun's bounty "Get the most reposts and
likes on make.fun's newest X posts" ($500, top 50 paid).

## What the entry is
Fifteen posts on X from one public account (@syachriel123jr). Each post quotes,
or replies directly to, a different post from @makefunai's pool (their posts
with id >= 2125053632605196760). Every post's own text carries "make.fun"
written out, a tag of @makefunai, and the play code
`makefun-spatula-costume-meerkat`. The score is the sum over the posts of
likes + 2 x reposts + 2 x quotes, read by the house at the deadline
(2026-11-28 07:30 UTC). The draft text of every post lives in DRAFTS.md.

## What lives here
- `POSTS.json` — the hand-in list, `{"posts": ["https://x.com/<handle>/status/<id>", ...]}`,
  1 to 15 addresses, all from the one account.
- `main.ts` — Node 22 program (standard library only). It validates POSTS.json
  and copies it to the output directory; that copy is all the grader needs.
- `DRAFTS.md` — the 15 post drafts and the protocol for matching them to pool posts.

## Run it
```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Filling in the real posts
As each post goes up on X, replace the placeholder in POSTS.json with the real
addresses, in posting order, and resubmit the whole list before the deadline.
The last submission before the deadline is the one that counts.
