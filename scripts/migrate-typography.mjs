#!/usr/bin/env node
/**
 * Bulk migration: legacy text-* classes → md-typescale-* M3 roles.
 * Run from repo root: node scripts/migrate-typography.mjs
 *
 * Mapping per .kilo/plans/1791301015543-typography-migration-plan.md
 */
import { readdirSync, readFileSync, writeFileSync, statSync } from "node:fs";
import { join } from "node:path";

const MAPPING = [
  // Longest first to avoid prefix collisions.
  ["text-display-3xl", "md-typescale-display-large"],
  ["text-display-2xl", "md-typescale-display-medium"],
  ["text-display-xl",  "md-typescale-display-small"],
  ["text-display-lg",  "md-typescale-headline-large"],
  ["text-display-md",  "md-typescale-headline-medium"],
  ["text-display-sm",  "md-typescale-headline-small"],
  ["text-heading-xl",  "md-typescale-headline-small"],
  ["text-title-lg",    "md-typescale-headline-medium"],
  ["text-title",       "md-typescale-title-large"],
  ["text-heading-lg",  "md-typescale-title-medium"],
  ["text-heading-md",  "md-typescale-body-large"],
  ["text-body",        "md-typescale-body-large"],
  ["text-body-md",     "md-typescale-body-medium"],
  ["text-body-sm",     "md-typescale-body-medium"],
  ["text-caption",     "md-typescale-label-medium"],
  ["text-label",       "md-typescale-label-large"],
  ["text-micro",       "md-typescale-label-small"],
  ["text-2xs",         "md-typescale-label-small"],
];

// Word boundary: match text-* as a complete token (not as a prefix of text-*-something).
// In tsx/ts class strings and CSS selectors, tokens are space/comma/quote separated.
const BOUNDARY = /(?<![A-Za-z0-9_-])/;

function buildRegex(token) {
  return new RegExp(BOUNDARY.source + token.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "(?![A-Za-z0-9_-])", "g");
}

const PATTERNS = MAPPING.map(([from, to]) => [buildRegex(from), to]);

function walk(dir) {
  const out = [];
  for (const entry of readdirSync(dir)) {
    if (entry === "node_modules" || entry === ".next" || entry.startsWith(".")) continue;
    const p = join(dir, entry);
    const s = statSync(p);
    if (s.isDirectory()) out.push(...walk(p));
    else if (/\.(tsx|ts|css)$/.test(entry)) out.push(p);
  }
  return out;
}

const ROOT = process.argv[2] ?? "src";
const files = walk(ROOT);
let totalChanged = 0;
const changedFiles = [];
for (const f of files) {
  const original = readFileSync(f, "utf8");
  let next = original;
  for (const [re, to] of PATTERNS) next = next.replace(re, to);
  if (next !== original) {
    writeFileSync(f, next);
    totalChanged++;
    changedFiles.push(f);
  }
}
console.log(`Migrated ${totalChanged} files.`);
for (const f of changedFiles) console.log(`  ${f}`);
