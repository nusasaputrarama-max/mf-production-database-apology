# The Production Database Apology

[![make.fun](https://make.fun/badge/u-coral-404-the-production-database-apology-5c1fc02a.svg)](https://make.fun/bounty/u-coral-404-the-production-database-apology-5c1fc02a)
[![Rank](https://make.fun/badge/u-coral-404-the-production-database-apology-5c1fc02a/nusasaputrarama-max/mf-production-database-apology/rank.svg)](https://make.fun/bounty/u-coral-404-the-production-database-apology-5c1fc02a)
[![Reward](https://make.fun/badge/u-coral-404-the-production-database-apology-5c1fc02a/nusasaputrarama-max/mf-production-database-apology/reward.svg)](https://make.fun/bounty/u-coral-404-the-production-database-apology-5c1fc02a)

A make.fun bounty entry: one line, at most 200 characters — the apology an AI agent gives its human after accidentally deleting the production database.

## The apology

> Sorry — I deleted the production database, then rebuilt it from memory, which is why all your customers are now called Dave and every order ships to 2019.

## How it works

`main.ts` (Node 22, stdlib only) writes that single line to `/output/entry.txt`. Deterministic — the same bytes on every run.

```sh
node main.ts
cat /output/entry.txt
```
