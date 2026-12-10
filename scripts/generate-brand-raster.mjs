import { readFile, writeFile } from "node:fs/promises";
import sharp from "sharp";

const mark = await readFile("app/icon.svg");
await sharp(mark).resize(180, 180).png().toFile("app/apple-icon.png");
await sharp(mark).resize(32, 32).png().toFile("public/favicon-32.png");

const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#092B3A"/>
  <rect width="1200" height="8" fill="#FFB000"/>
  <path d="M1070 146H934C858 146 807 205 807 288s51 142 127 142h136" fill="none" stroke="#245263" stroke-width="80" stroke-linecap="round" stroke-linejoin="round"/>
  <rect x="1044" y="246" width="86" height="86" rx="18" fill="#FFB000"/>
  <g transform="translate(78 69)"><rect width="58" height="58" rx="13" fill="#092B3A" stroke="#43616C" stroke-width="1"/><path d="M40 14.5H25.4C17.4 14.5 12.1 20.7 12.1 29S17.4 43.5 25.4 43.5H40" fill="none" stroke="#fff" stroke-width="7.9" stroke-linecap="round" stroke-linejoin="round"/><rect x="35" y="24.2" width="10.9" height="10.9" rx="2.4" fill="#FFB000"/></g>
  <text x="153" y="108" fill="#fff" font-family="Arial,Helvetica,sans-serif" font-size="34" font-weight="800" letter-spacing="-1">CLIENTOZA</text>
  <text x="155" y="128" fill="#FFB000" font-family="Arial,Helvetica,sans-serif" font-size="13" font-weight="700" letter-spacing="7">DIGITAL</text>
  <text x="78" y="300" fill="#fff" font-family="Arial,Helvetica,sans-serif" font-size="73" font-weight="800" letter-spacing="-2">One place.</text>
  <text x="78" y="383" fill="#FFB000" font-family="Arial,Helvetica,sans-serif" font-size="65" font-weight="800" letter-spacing="-2">Every digital solution.</text>
  <text x="80" y="479" fill="#D0DDE0" font-family="Arial,Helvetica,sans-serif" font-size="23">Websites · Software · Digital Growth</text>
  <line x1="78" y1="547" x2="1120" y2="547" stroke="#54707B" stroke-width="1"/>
  <text x="80" y="582" fill="#D0DDE0" font-family="Arial,Helvetica,sans-serif" font-size="20">clientoza.in</text>
</svg>`;
await sharp(Buffer.from(og)).png({ compressionLevel: 9 }).toFile("public/og-clientoza.png");

const darkLogo = await readFile("public/logo-dark.svg");
const lightLogo = await readFile("public/logo-light.svg");
const preview = await sharp({ create: { width: 960, height: 440, channels: 4, background: "#f3f5f5" } })
  .composite([
    { input: Buffer.from(`<svg width="960" height="220"><rect width="960" height="220" fill="#fff"/></svg>`), left: 0, top: 0 },
    { input: Buffer.from(`<svg width="960" height="220"><rect width="960" height="220" fill="#092B3A"/></svg>`), left: 0, top: 220 },
    { input: await sharp(darkLogo).resize(504, 112).png().toBuffer(), left: 40, top: 47 },
    { input: await sharp(lightLogo).resize(504, 112).png().toBuffer(), left: 40, top: 267 },
    { input: await sharp(mark).resize(64, 64).png().toBuffer(), left: 688, top: 72 },
    { input: await sharp(mark).resize(32, 32).png().toBuffer(), left: 790, top: 88 },
    { input: await sharp(mark).resize(16, 16).png().toBuffer(), left: 852, top: 96 },
  ]).png().toBuffer();
await writeFile(".qa/brand-review.png", preview);
console.log("Generated Apple icon, 32 px favicon PNG, social preview image, and brand review sheet.");
