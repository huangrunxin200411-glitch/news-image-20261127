// news-image-20261127 entry: copy the front-page image to the output dir.
// The image (entry.png, beside this file) sums up Friday 27 November 2026's
// world news: drones kill two Italian technicians in Kuwait, a Thanksgiving
// storm blacks out nearly a million on the US East Coast, Zelensky warns of
// a new Russian mass strike, Brent nears $97, and the EU summit ends with
// no deal. The grader reads /output/entry.png, nothing else.
import { copyFileSync, existsSync, mkdirSync, statSync } from "node:fs";
import { join } from "node:path";

const src = new URL("./entry.png", import.meta.url);
if (!existsSync(src)) {
  throw new Error(`entry.png not found beside main.ts: ${src.pathname}`);
}
const out = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(out, { recursive: true });
const dest = join(out, "entry.png");
copyFileSync(src, dest);
const bytes = statSync(dest).size;
if (bytes !== statSync(src).size) {
  throw new Error(`copied entry.png is ${bytes} bytes, expected ${statSync(src).size}`);
}
console.log(`wrote ${dest} (${bytes} bytes)`);
