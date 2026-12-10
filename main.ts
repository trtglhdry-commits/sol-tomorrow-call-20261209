// SOL Tomorrow: The Sharpest One-Line Call
// Writes one sentence — an exact SOL/USD call for tomorrow plus its single
// catalyst — to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
//
// Frame: the short squeeze. Crowded perp shorts are still paying negative
// funding after SOL bounced twice off the $58.58 low, so they must buy back;
// buying back above the $63.85 seven-day midpoint is what prints $65.80.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Tomorrow SOL prints $65.80: perp shorts still paying funding after the $58.58 bounce must buy back above the $63.85 midpoint.";

// Gate assertions: 1-160 chars, single line, non-whitespace, no trailing newline.
if (LINE.length < 1 || LINE.length > 160) {
  throw new Error(`entry length ${LINE.length} outside 1-160`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (LINE !== LINE.trim()) {
  throw new Error("entry must not have leading/trailing whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
