// Weirdest Job Title: Blind Judge Showdown
// Writes one invented job title (60 characters or fewer) to
// $MAKEFUN_OUTPUT_DIR/entry.txt. Node 22+, stdlib only, deterministic.
// The program is self-contained: it reads no repo files and needs no
// script-relative paths, so it writes straight to the output dir given
// by the environment (or /output by default).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: a real-sounding job with one gloriously specific twist.
// A senior apologizer, a haunted elevator, and the one floor every
// building pretends not to have — Floor 13.
const ENTRY = "Senior Apologizer to Haunted Elevators, Floor 13";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
