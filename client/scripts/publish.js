// Copies the generated SPA into Laravel's public/_nuxt directory.
import { copyFileSync, cpSync, rmSync } from "node:fs";
import { fileURLToPath } from "node:url";

const output = fileURLToPath(new URL("../.output/public/", import.meta.url));
const target = fileURLToPath(new URL("../../public/_nuxt/", import.meta.url));

rmSync(target, { recursive: true, force: true });
cpSync(`${output}_nuxt`, target, { recursive: true });
copyFileSync(`${output}200.html`, `${target}index.html`);
