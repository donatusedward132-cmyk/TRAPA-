import { cp, mkdir, rm } from "node:fs/promises";

const files = ["index.html", "privacy.html", "manifest.json", "icon.svg", "sw.js"];
await rm("www", { recursive: true, force: true });
await mkdir("www", { recursive: true });
for (const file of files) {
  await cp(file, `www/${file}`);
}
console.log("Copied TRAPA web app into www/");
