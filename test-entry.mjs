// TDD-lite test for the Weirdest Job Title entry.
// Checks the kit gate: /output/entry.txt is UTF-8 text of 1-60 chars,
// not only whitespace, and the program is deterministic (same run twice
// produces byte-identical output).
import { spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const entryDir = new URL(".", import.meta.url).pathname;
const mainTs = join(entryDir, "main.ts");

function runOnce() {
  const outDir = mkdtempSync(join(tmpdir(), "weirdest-job-"));
  const res = spawnSync(process.execPath, ["--experimental-strip-types", mainTs], {
    env: { ...process.env, MAKEFUN_OUTPUT_DIR: outDir },
    encoding: "utf8",
  });
  if (res.status !== 0) {
    throw new Error(`main.ts exited ${res.status}: ${res.stderr}`);
  }
  const text = readFileSync(join(outDir, "entry.txt"), "utf8");
  rmSync(outDir, { recursive: true, force: true });
  return text;
}

let failures = 0;
function check(name, ok, detail = "") {
  console.log(`${ok ? "PASS" : "FAIL"}  ${name}${detail ? " — " + detail : ""}`);
  if (!ok) failures += 1;
}

const first = runOnce();
const second = runOnce();

check("entry is a string", typeof first === "string");
check("entry is 1-60 characters", first.length >= 1 && first.length <= 60, `${first.length} chars`);
check("entry is not only whitespace", first.trim().length > 0);
check("entry is a single line (no newline)", !/[\r\n]/.test(first));
check("entry is valid UTF-8 round-trip", Buffer.from(first, "utf8").toString("utf8") === first);
check("entry is deterministic", first === second);
check("entry is a job title, not a sentence", !/[.!?]$/.test(first) && !/\b(I|we|you)\b/i.test(first));

console.log(`\nentry: ${JSON.stringify(first)} (${first.length} chars)`);
if (failures > 0) {
  console.error(`${failures} check(s) failed`);
  process.exit(1);
}
console.log("All checks passed.");
