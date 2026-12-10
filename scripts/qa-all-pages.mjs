import { readFile } from "node:fs/promises";

const xml = await readFile("out/sitemap.xml", "utf8");
const routes = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => new URL(match[1]).pathname);
const targets = await fetch("http://127.0.0.1:9222/json").then(response => response.json());
const target = targets.find(item => item.type === "page");
if (!target) throw new Error("No Chrome page target available");
const socket = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((resolve, reject) => {
  socket.addEventListener("open", resolve, { once: true });
  socket.addEventListener("error", reject, { once: true });
});
let nextId = 1;
const pending = new Map();
socket.addEventListener("message", event => {
  const message = JSON.parse(event.data);
  if (!message.id || !pending.has(message.id)) return;
  const { resolve, reject } = pending.get(message.id);
  pending.delete(message.id);
  message.error ? reject(new Error(message.error.message)) : resolve(message.result);
});
const call = (method, params = {}) => new Promise((resolve, reject) => {
  const id = nextId++;
  pending.set(id, { resolve, reject });
  socket.send(JSON.stringify({ id, method, params }));
});
await call("Page.enable");
await call("Runtime.enable");
const issues = [];
for (const width of [360, 390, 430, 768, 1024, 1440, 1920]) {
  await call("Emulation.setDeviceMetricsOverride", { width, height: 900, deviceScaleFactor: 1, mobile: width < 768 });
  for (const [index, route] of routes.entries()) {
    await call("Page.navigate", { url: `http://127.0.0.1:3000${route}` });
    let result;
    for (let attempt = 0; attempt < 60; attempt++) {
      const evaluation = await call("Runtime.evaluate", { expression: "JSON.stringify({path:location.pathname,ready:document.readyState,client:document.documentElement.clientWidth,scroll:document.documentElement.scrollWidth,images:[...document.images].filter(image=>image.loading!=='lazy'&&image.complete&&image.naturalWidth===0).map(image=>image.currentSrc).slice(0,3)})", returnByValue: true });
      try { result = JSON.parse(evaluation.result.value); } catch { /* Navigation is still in progress. */ }
      if (result?.path.replace(/\/$/, "") === route.replace(/\/$/, "") && result.ready === "complete") break;
      await new Promise(resolve => setTimeout(resolve, 50));
    }
    if (!result || result.path.replace(/\/$/, "") !== route.replace(/\/$/, "")) issues.push({ width, route, error: "navigation timeout" });
    else if (result.scroll > result.client + 1 || result.images.length) issues.push({ width, route, ...result });
    if ((index + 1) % 50 === 0) console.log(`${width}px: ${index + 1}/${routes.length}`);
  }
  console.log(`${width}px: checked ${routes.length} pages`);
}
socket.close();
console.log(JSON.stringify({ pages: routes.length, viewportWidths: 7, issues }, null, 2));
if (issues.length) process.exitCode = 1;
