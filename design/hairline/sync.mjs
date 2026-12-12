// Copies the Hairline figures into public/hairline, each wrapped in its own scope:
// they are classic scripts with top-level consts, so two on one page would collide.
// Run from the repo root after editing a figure: node design/hairline/sync.mjs
import { readFileSync, writeFileSync } from "node:fs";
const here = new URL(".", import.meta.url), out = new URL("../../public/hairline/", import.meta.url);
for (const name of ["gate", "sprint", "route"]) {
  const src = readFileSync(new URL(`${name}.js`, here), "utf8");
  writeFileSync(new URL(`${name}.js`, out), `/* built from design/hairline/${name}.js by sync.mjs */\n(() => {\n${src}\n})();\n`);
}
console.log("synced gate, sprint, route");
