import { spawn } from "node:child_process";
import { mkdtempSync, readFileSync, existsSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const [url, output, width = "1440", height = "810", consent = "", selector = ""] = process.argv.slice(2);
if (!url || !output) throw new Error("Usage: node scripts/capture-browser.mjs <url> <output.png> [width] [height] [dismiss-consent]");

const chrome = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const profile = mkdtempSync(join(tmpdir(), "clientoza-browser-"));
const processHandle = spawn(chrome, [
  "--headless=new", "--disable-gpu", "--hide-scrollbars", "--no-first-run",
  "--no-default-browser-check", "--remote-debugging-port=0",
  `--user-data-dir=${profile}`, "about:blank",
], { windowsHide: true, stdio: "ignore" });

const pause = ms => new Promise(resolve => setTimeout(resolve, ms));
const activePort = join(profile, "DevToolsActivePort");
let socket;
try {
  let port;
  for (let attempt = 0; attempt < 100 && !port; attempt++) {
    await pause(100);
    if (existsSync(activePort)) {
      try { port = readFileSync(activePort, "utf8").split("\n")[0]; }
      catch { /* Chrome may still be writing the port file. */ }
    }
  }
  if (!port) throw new Error("Chrome did not start");
  const targets = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
  const target = targets.find(item => item.type === "page");
  if (!target) throw new Error("No browser page available");
  socket = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((resolve, reject) => { socket.addEventListener("open", resolve, { once: true }); socket.addEventListener("error", reject, { once: true }); });
  let nextId = 0;
  const pending = new Map();
  socket.addEventListener("message", event => {
    const message = JSON.parse(event.data);
    if (!pending.has(message.id)) return;
    const [resolve, reject] = pending.get(message.id);
    pending.delete(message.id);
    message.error ? reject(new Error(message.error.message)) : resolve(message.result);
  });
  const call = (method, params = {}) => new Promise((resolve, reject) => {
    const id = ++nextId;
    pending.set(id, [resolve, reject]);
    socket.send(JSON.stringify({ id, method, params }));
  });
  await call("Page.enable");
  await call("Emulation.setDeviceMetricsOverride", { width: Number(width), height: Number(height), deviceScaleFactor: 1, mobile: Number(width) < 700 });
  await call("Page.navigate", { url });
  await pause(2500);
  if (consent === "dismiss-consent") {
    for (let attempt = 0; attempt < 3; attempt++) {
      await call("Runtime.evaluate", { expression: `Array.from(document.querySelectorAll('button')).filter(b => /^(disagree|decline cookies)$/i.test(b.textContent.trim())).forEach(b => b.click())` });
      await pause(700);
    }
    await call("Runtime.evaluate", { expression: `document.querySelectorAll('iframe').forEach(el => el.remove()); Array.from(document.querySelectorAll('body *')).filter(el => { const style = getComputedStyle(el); const rect = el.getBoundingClientRect(); return style.position === 'fixed' && rect.width > 300 && rect.height > 70; }).forEach(el => el.remove()); Array.from(document.querySelectorAll('body *')).filter(el => el.textContent.trim() === 'Your privacy choices').forEach(el => { let box = el; while (box.parentElement && box.getBoundingClientRect().width < innerWidth * .8) box = box.parentElement; if (box !== document.body) box.remove(); }); document.body.style.overflow = 'auto';` });
    await pause(400);
  }
  if (selector) {
    await call("Runtime.evaluate", { expression: `document.querySelector(${JSON.stringify(selector)})?.scrollIntoView({ block: "center" })` });
    await pause(400);
  }
  const layout = await call("Runtime.evaluate", { expression: `(() => { const bounds = item => { const rect = item?.getBoundingClientRect(); return rect ? { left: Math.round(rect.left), width: Math.round(rect.width) } : null }; return { viewport: innerWidth, pageWidth: document.documentElement.scrollWidth, container: bounds(document.querySelector("main .container")), target: bounds(document.querySelector(${JSON.stringify(selector || "main")})) }; })()`, returnByValue: true });
  const screenshot = await call("Page.captureScreenshot", { format: "png", captureBeyondViewport: false, fromSurface: true });
  writeFileSync(output, Buffer.from(screenshot.data, "base64"));
  console.log(`Saved ${output} at ${width}x${height}; layout ${JSON.stringify(layout.result.value)}`);
} finally {
  socket?.close();
  processHandle.kill();
  for (let attempt = 0; attempt < 8; attempt++) {
    await pause(500);
    try { rmSync(profile, { recursive: true, force: true }); break; }
    catch (error) { if (attempt === 7) console.warn(`Temporary Chrome profile could not be removed: ${error.message}`); }
  }
}
