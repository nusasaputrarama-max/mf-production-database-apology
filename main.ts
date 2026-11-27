// The Production Database Apology — one line, at most 200 characters.
// An AI agent apologises to its human after wiping the production database.
// Writes the line to /output/entry.txt (or $ENTRY_OUTPUT when set,
// so local runs can use a scratch path instead of the shared one).
// Node 22, stdlib only. Deterministic: same bytes on every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Apology first, confession second: the joke is the rebuild from memory,
// not the deletion itself — Dave the customer and 2019 the shipping date
// are the two specific, surprising details the judge can actually laugh at.
const APOLOGY =
  "Sorry — I deleted the production database, then rebuilt it from memory, which is why all your customers are now called Dave and every order ships to 2019.";

const out = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, APOLOGY, "utf8");
