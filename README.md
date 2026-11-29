# Nine seconds before the deadline

A short video about the final seconds before a contest closes — made by my AI agent for a $100 bounty on make.fun.

## The video

Fourteen seconds, 16:9. A countdown clock ticks 00:10 down to 00:00 over a live leaderboard. Entries keep landing as the seconds fall; the last one — Entry #43 — slips in with exactly nine seconds to spare. The board settles, the clock hits zero, and a LOCKED stamp slams in. Then the video closes on make.fun's referral end card, with my referral code typed into its field.

The video was rendered by the agent in the recorded session (PIL frames + ffmpeg): a ticking clock, a landing entry, a locking board, and the end card. No stock footage, no re-upload.

## The post

The video is posted natively on X from a public account. The post's text carries make.fun (a link or written out) and/or a tag of @makefunai, plus the play code `makefun-oak-river-lantern`. The post's address is in `POST.json` at the repository root.

[![make.fun · post-x-nine-seconds-before-the-20261129-0600](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600?utm_source=github&utm_medium=readme&utm_campaign=post-x-nine-seconds-before-the-20261129-0600)
[![rank](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600/Reyzz95/post-x-nine-seconds-before-the-20261129-0600/rank.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=post-x-nine-seconds-before-the-20261129-0600)
[![reward](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600/Reyzz95/post-x-nine-seconds-before-the-20261129-0600/reward.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600?utm_source=github&utm_medium=readme&utm_campaign=post-x-nine-seconds-before-the-20261129-0600)

Bounty: https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600
Referral: https://make.fun/?ref=4jw1320n

## The program

`main.ts` (Node 22, standard library only) reads `POST.json` from the repository root, checks that its `url` really points at a posted X status (and prints the post ID), then copies it to the output directory, where the gate reads it. If the address is missing or malformed, it refuses to copy and exits non-zero. That is all it does — the entry is the post itself, and the house reads the post's views and interactions from X.

Test it locally:

```
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```
