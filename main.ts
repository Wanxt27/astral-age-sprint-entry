// main.ts — entrypoint for the Astral Age make.fun entry.
// The video was made before entry by build-video.mjs on the builder's own
// machine. This program only hands in the sheet of stills: it copies
// keyframes.jpg (the 8-still sheet of video.mp4, made with the kit's exact
// commands) to /output/entry.png, verifies the copy landed, and prints
// that path. Standard library only; runs on Node 22.
import { copyFileSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const out = join(outDir, "entry.png");
copyFileSync(join(here, "keyframes.jpg"), out);
// Verify the copy before reporting it: it must exist and be non-empty.
const size = statSync(out).size;
if (size === 0) throw new Error(`entry.png is empty after copy: ${out}`);
console.log(out);
console.error(`entry.png: ${size} bytes`);
