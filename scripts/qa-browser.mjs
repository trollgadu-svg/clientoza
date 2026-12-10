import { writeFile } from "node:fs/promises";

const [pagePath = "/", widthArg = "390", screenshotPath, scrollSelector] = process.argv.slice(2);
const width = Number(widthArg);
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
  if (message.error) reject(new Error(message.error.message));
  else resolve(message.result);
});
function call(method, params = {}) {
  const id = nextId++;
  return new Promise((resolve, reject) => {
    pending.set(id, { resolve, reject });
    socket.send(JSON.stringify({ id, method, params }));
  });
}
await call("Page.enable");
await call("Runtime.enable");
await call("Emulation.setDeviceMetricsOverride", { width, height: 850, deviceScaleFactor: 1, mobile: width < 768 });
await call("Page.navigate", { url: `http://127.0.0.1:3000${pagePath}` });
for (let attempt = 0; attempt < 80; attempt++) {
  const state = await call("Runtime.evaluate", { expression: "JSON.stringify({ path: location.pathname, ready: document.readyState, stylesReady: [...document.querySelectorAll('link[rel=stylesheet]')].filter(link => link.href.startsWith(location.origin)).every(link => Boolean(link.sheet)) })", returnByValue: true });
  const page = JSON.parse(state.result.value);
  if (page.path === pagePath && page.ready === "complete" && page.stylesReady) break;
  await new Promise(resolve => setTimeout(resolve, 100));
}
await new Promise(resolve => setTimeout(resolve, 400));
const report = await call("Runtime.evaluate", { expression: `JSON.stringify((() => {
  const visible = element => { const style = getComputedStyle(element); return style.display !== 'none' && style.visibility !== 'hidden'; };
  const overflow = [...document.querySelectorAll('body *')].filter(visible).map(element => ({ element, rect: element.getBoundingClientRect() })).filter(item => item.rect.right > innerWidth + 2 || item.rect.left < -2).sort((a, b) => b.rect.right - a.rect.right).slice(0, 12).map(item => ({ tag: item.element.tagName, className: String(item.element.className).slice(0, 90), left: Math.round(item.rect.left), right: Math.round(item.rect.right), text: item.element.textContent?.trim().slice(0, 70) }));
  return { url: location.pathname, viewport: innerWidth, visualViewport: visualViewport?.width, clientWidth: document.documentElement.clientWidth, scrollWidth: document.documentElement.scrollWidth, bodyScrollWidth: document.body.scrollWidth, h1: document.querySelector('h1')?.textContent?.trim(), overflow };
})())`, returnByValue: true });
console.log(JSON.stringify(JSON.parse(report.result.value), null, 2));
if (screenshotPath) {
  if (scrollSelector) {
    await call("Runtime.evaluate", { expression: `document.querySelector(${JSON.stringify(scrollSelector)})?.scrollIntoView({behavior:'instant',block:'start'})` });
    await call("Runtime.evaluate", { expression: "Promise.all([...document.images].filter(image => { const bounds = image.getBoundingClientRect(); return bounds.bottom >= 0 && bounds.top <= innerHeight; }).map(image => image.decode().catch(() => null)))", awaitPromise: true });
    await new Promise(resolve => setTimeout(resolve, 150));
  }
  const screenshot = await call("Page.captureScreenshot", { format: "png", captureBeyondViewport: false });
  await writeFile(screenshotPath, Buffer.from(screenshot.data, "base64"));
}
socket.close();
