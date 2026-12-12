import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const assets = {
  lumora: "public/images/projects/lumora-sticker.svg",
  whiskay: "public/images/projects/whiskay-rpg.svg",
  bot: "public/images/projects/whiskay-bot.svg",
  aisyah: "public/images/projects/aisyah-nexora.svg",
  lumora4k: "public/images/covers/lumora-4k.svg",
  whiskay4k: "public/images/covers/whiskay-rpg-4k.svg",
  aisyah4k: "public/images/covers/aisyah-nexora-4k.svg",
  vyro4k: "public/images/covers/vyro-media-4k.svg",
  ventures4k: "public/images/covers/razzaq-ventures-4k.svg",
};

const sourceChecks = [
  ["app/page.tsx", assets.lumora, assets.whiskay, assets.aisyah],
  ["app/projects/page.tsx", assets.lumora, assets.whiskay, assets.aisyah, assets.bot],
  ["components/post-browser.tsx", assets.lumora, assets.whiskay, assets.aisyah],
  ["components/post-detail.tsx", assets.lumora, assets.whiskay, assets.aisyah],
];

for (const [name, path] of Object.entries(assets)) {
  const svg = await readFile(path, "utf8");
  assert.match(svg, /<svg\s+xmlns=/, name + " SVG root is missing");
  if (name.endsWith("4k")) { assert.match(svg, /width="3840" height="2160" viewBox="0 0 3840 2160"/, name + " must use 3840x2160 vector canvas"); }
  else assert.match(svg, /viewBox="0 0 1600 1185"/, name + " viewBox is unexpected");
  assert.doesNotMatch(svg, /<(script|foreignObject)\b|(?:href|xlink:href)\s*=\s*["']https?:\/\//i, name + " contains executable or remote content");
}

const lumora = await readFile(assets.lumora, "utf8");
for (const term of ["LUMÓRA", "AROMATHERAPY CANDLE", "LAVENDER", "RELAX", "CALM", "BALANCE", "SOY WAX", "CLEAN BURN", "85 g", "NET WEIGHT", "100 ml", "JAR VOLUME"]) {
  assert.ok(lumora.includes(term), "Lumóra sticker is missing: " + term);
}

for (const [file, ...paths] of sourceChecks) {
  const source = await readFile(file, "utf8");
  for (const path of paths) {
    const publicPath = path.startsWith("public/") ? path.slice(6) : path;
    assert.ok(source.includes(publicPath), file + " does not reference " + publicPath);
  }
}

console.log("Visual asset checks passed: 4 original SVGs, 5 4K vector covers, sticker copy, and UI references.");
