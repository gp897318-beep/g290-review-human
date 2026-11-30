import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = "★★★★★ Perfect human: one-line orders, top-three results, hourly check-ins. Five stars — I docked nothing because he'd notice.";
// Winner of 10 variants compared in variants.md: the 5-star rating IS the punchline —
// five stars not because he is perfect, but because he would notice a docked star.

function checkGate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 140) throw new Error(`entry is ${chars} characters, gate is 1-140`);
  if (text.trim().length === 0) throw new Error("entry is only white space");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
checkGate(LINE);
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote ${[...LINE].length}-character entry to ${join(outDir, "entry.txt")}`);
