import sharp from "sharp";
import { tmpdir } from "node:os";
import { join } from "node:path";

const captures = {
  "loveverse-clean": "loveverse",
  devpawn: "devpawn",
  bhurvgroup: "bhurv-group",
  measuretobuild: "outdoor-project-calculator",
  manortha: "manortha",
  five63: "five63",
};

for (const [source, destination] of Object.entries(captures)) {
  const input = join(tmpdir(), `clientoza-${source}.png`);
  await Promise.all([
    sharp(input).resize(1200, 675).webp({ quality: 84 }).toFile(`public/portfolio/${destination}.webp`),
    sharp(input).resize(640, 360).webp({ quality: 78 }).toFile(`public/portfolio/${destination}-640.webp`),
  ]);
  console.log(`Imported ${destination}`);
}
