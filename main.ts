import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const out = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const text =
  "Official ruling: everyone's 10% right, 90% hungry. Pausing for snacks; whoever returns with a solution, not a screenshot, wins.";
await mkdir(out, { recursive: true });
await writeFile(join(out, "entry.txt"), text, "utf8");
