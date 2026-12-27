import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const complaint =
  "You flip me for the cold side, punch me into a new shape, drool through both — " +
  "and now I sleep face-down on the floor, folded in half like a dropped taco.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), complaint + "\n", "utf8");
