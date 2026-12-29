// Run locally where Lovable's asset CLI is available. Keeps raw logos out of this repository.
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { resolve, join } from "node:path";
import { execFileSync } from "node:child_process";
const target = process.argv[2];
if (!target)
  throw new Error("Choose a new export folder: bun scripts/export-vercel.ts /tmp/ashal-vercel");
const destination = resolve(target);
if (existsSync(destination))
  throw new Error("Choose a new folder so existing files are never overwritten.");
mkdirSync(destination, { recursive: true });
for (const file of [
  "src",
  "public",
  "scripts",
  "package.json",
  "bun.lock",
  "tsconfig.json",
  "vite.config.ts",
  "README.md",
]) {
  if (existsSync(file)) cpSync(file, join(destination, file), { recursive: true });
}
for (const name of readdirSync("src/assets").filter((name) => name.endsWith(".asset.json"))) {
  const source = join("src/assets", name);
  const asset = JSON.parse(readFileSync(source, "utf8")) as { url: string };
  const temporary = join(destination, name.replace(".asset.json", ".download"));
  execFileSync("lovable-assets", ["get", "--file", source, "--output", temporary], {
    stdio: "inherit",
  });
  const folder = join(destination, "public", asset.url.slice(1));
  mkdirSync(resolve(folder, ".."), { recursive: true });
  const { renameSync } = await import("node:fs");
  renameSync(temporary, folder);
}
writeFileSync(
  join(destination, "VERCEL.md"),
  "Import this exported folder into Vercel. Use bun install and bun run build; Nitro auto-detects Vercel. Set VITE_SITE_URL to your final https site address before building so social image tags use that origin. Logos are exported locally; no Lovable preview login is required. Do not set a SPA rewrite or output-directory override.\n",
);
console.log("Vercel source exported with all four logos:", destination);
