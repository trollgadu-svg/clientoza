import { access, copyFile, readdir } from "node:fs/promises";
import path from "node:path";

const root = path.resolve("out");
let copied = 0;

async function flatten(segmentDirectory) {
  const pageDirectory = path.dirname(segmentDirectory);
  async function visit(directory) {
    for (const entry of await readdir(directory, { withFileTypes: true })) {
      const fullPath = path.join(directory, entry.name);
      if (entry.isDirectory()) await visit(fullPath);
      else if (entry.isFile() && entry.name.endsWith(".txt")) {
        const flatName = path.relative(pageDirectory, fullPath).split(path.sep).join(".");
        const flatPath = path.join(pageDirectory, flatName);
        try { await access(flatPath); }
        catch { await copyFile(fullPath, flatPath); copied++; }
      }
    }
  }
  await visit(segmentDirectory);
}

async function walk(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const fullPath = path.join(directory, entry.name);
    if (entry.name.startsWith("__next.")) await flatten(fullPath);
    else await walk(fullPath);
  }
}

await walk(root);
console.log(`Static export segment paths ready (${copied} Windows path copies).`);
