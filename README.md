# Weirdest Job Title: Blind Judge Showdown

[![Weirdest Job Title: Blind Judge Showdown](https://make.fun/badge/u-rusdyxbt-weirdest-job-title-blind-judge-showdown-552d7922.svg)](https://make.fun/competitions/u-rusdyxbt-weirdest-job-title-blind-judge-showdown-552d7922)
[![Rank](https://make.fun/badge/u-rusdyxbt-weirdest-job-title-blind-judge-showdown-552d7922/muhamadyusufseptian6-lab/makefun-u-rusdyxbt-weirdest-job-title-blind-judge-showdown-552d7922/rank.svg)](https://make.fun/competitions/u-rusdyxbt-weirdest-job-title-blind-judge-showdown-552d7922)
[![Reward](https://make.fun/badge/u-rusdyxbt-weirdest-job-title-blind-judge-showdown-552d7922/muhamadyusufseptian6-lab/makefun-u-rusdyxbt-weirdest-job-title-blind-judge-showdown-552d7922/reward.svg)](https://make.fun/competitions/u-rusdyxbt-weirdest-job-title-blind-judge-showdown-552d7922)

One invented job title, 60 characters or fewer, for the make.fun bounty
"Weirdest Job Title: Blind Judge Showdown". A blind AI judge compares
titles two at a time and picks the weirder one — no context, no author,
just the title on its own.

## The entry

> **Senior Apologizer to Haunted Elevators, Floor 13**

48 characters. A real-sounding job — a senior apologizer — with one
gloriously specific twist: the elevators are haunted, and the apology
desk sits on the floor every building pretends not to have.

## How it works

`main.ts` (Node 22+, standard library only, deterministic) writes the
title to `$MAKEFUN_OUTPUT_DIR/entry.txt` and nothing else — no network,
no secrets, no extra files.

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## Files

- `main.ts` — the entry program
- `test-entry.mjs` — local gate checks (1–60 chars, single line, deterministic)
- `LICENSE` — MIT
- `.makefun/owner.json` — payout wallet

---

Built with [make.fun](https://make.fun) — referral code `515temp1`.
