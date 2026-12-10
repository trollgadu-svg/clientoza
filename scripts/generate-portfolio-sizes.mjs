import { readdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const folder = path.resolve("public/portfolio");
const images = (await readdir(folder)).filter(name => name.endsWith(".webp") && !name.endsWith("-640.webp"));
for (const name of images) {
  await sharp(path.join(folder, name)).resize({ width: 640, withoutEnlargement: true }).webp({ quality: 78, effort: 5 }).toFile(path.join(folder, name.replace(/\.webp$/, "-640.webp")));
}
console.log(`Generated 640 px WebP variants for ${images.length} portfolio images.`);
