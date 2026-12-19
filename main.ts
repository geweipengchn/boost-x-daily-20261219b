import { copyFileSync, mkdirSync } from "node:fs";
const out = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(out, { recursive: true });
copyFileSync(new URL("./POSTS.json", import.meta.url), out + "/POSTS.json");




