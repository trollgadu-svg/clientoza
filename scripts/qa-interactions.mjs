const targets = await fetch("http://127.0.0.1:9222/json").then(response => response.json());
const page = targets.find(target => target.type === "page");
if (!page) throw new Error("No Chrome page target available");
const socket = new WebSocket(page.webSocketDebuggerUrl);
await new Promise((resolve, reject) => {
  socket.addEventListener("open", resolve, { once: true });
  socket.addEventListener("error", reject, { once: true });
});
let id = 1;
const pending = new Map();
socket.addEventListener("message", event => {
  const message = JSON.parse(event.data);
  if (!message.id || !pending.has(message.id)) return;
  const { resolve, reject } = pending.get(message.id);
  pending.delete(message.id);
  message.error ? reject(new Error(message.error.message)) : resolve(message.result);
});
function call(method, params = {}) {
  const requestId = id++;
  return new Promise((resolve, reject) => {
    pending.set(requestId, { resolve, reject });
    socket.send(JSON.stringify({ id: requestId, method, params }));
  });
}
async function evaluate(expression) {
  const response = await call("Runtime.evaluate", { expression, returnByValue: true, awaitPromise: true });
  if (response.exceptionDetails) throw new Error(response.exceptionDetails.text);
  return response.result.value;
}
async function navigate(route, width) {
  await call("Emulation.setDeviceMetricsOverride", { width, height: 850, deviceScaleFactor: 1, mobile: width < 768 });
  await call("Page.navigate", { url: `http://127.0.0.1:3000${route}` });
  for (let attempt = 0; attempt < 50; attempt++) {
    try {
      const state = await evaluate("({ path: location.pathname, ready: document.readyState, stylesReady: [...document.querySelectorAll('link[rel=stylesheet]')].filter(link => link.href.startsWith(location.origin)).every(link => Boolean(link.sheet)) })");
      if (state.path === route && state.ready === "complete" && state.stylesReady) break;
    } catch { /* The old document may be closing during navigation. */ }
    await new Promise(resolve => setTimeout(resolve, 100));
  }
  await new Promise(resolve => setTimeout(resolve, 600));
}
function check(condition, message) {
  console.log(`${condition ? "PASS" : "FAIL"} ${message}`);
  if (!condition) process.exitCode = 1;
}
await call("Page.enable");
await call("Runtime.enable");

await navigate("/", 390);
const mobile = await evaluate(`(() => {
  const menu = document.querySelector('.mobile-nav');
  const initiallyClosed = !menu.open;
  menu.querySelector('summary').click();
  const opened = menu.open && getComputedStyle(menu.querySelector('.mobile-menu')).display === 'grid';
  const services = menu.querySelector('.mobile-menu details');
  services.querySelector('summary').click();
  return { initiallyClosed, opened, servicesOpen: services.open, serviceLinks: services.querySelectorAll('a').length };
})()`);
check(mobile.initiallyClosed && mobile.opened && mobile.servicesOpen && mobile.serviceLinks >= 10, "mobile menu and service dropdown open");

await navigate("/", 1440);
const desktop = await evaluate(`(async () => {
  const trigger = document.querySelector('.desktop-nav .nav-trigger');
  trigger.focus();
  await new Promise(resolve => setTimeout(resolve, 220));
  const panel = trigger.parentElement.querySelector('.dropdown-panel');
  return { visible: getComputedStyle(panel).visibility, focused: trigger.parentElement.matches(':focus-within'), links: panel.querySelectorAll('a').length };
})()`);
check(desktop.visible === "visible" && desktop.links >= 10, "desktop service dropdown is keyboard accessible");
if (desktop.visible !== "visible" || desktop.links < 10) console.log("desktop details:", desktop);

await evaluate("[...document.querySelectorAll('.desktop-nav a')].find(link => link.textContent.trim() === 'About').click()");
let navigation = { path: "", heading: "" };
for (let attempt = 0; attempt < 30; attempt++) {
  try {
    navigation = await evaluate("({ path: location.pathname, heading: document.querySelector('h1')?.textContent?.trim() })");
    if (navigation.path === "/about/" && navigation.heading) break;
  } catch { /* Wait for the replacement document. */ }
  await new Promise(resolve => setTimeout(resolve, 100));
}
check(navigation.path === "/about/" && Boolean(navigation.heading?.toLowerCase().includes("digital solution")), "client-side navigation loads the About page");
if (navigation.path !== "/about/" || !navigation.heading?.toLowerCase().includes("digital solution")) console.log("navigation details:", navigation);

await navigate("/portfolio/", 390);
const portfolio = await evaluate(`(() => {
  const buttons = [...document.querySelectorAll('.portfolio-filter button')];
  const initial = document.querySelectorAll('.project-grid .project-card').length;
  buttons.find(button => button.textContent.includes('Desktop Applications')).click();
  return new Promise(resolve => setTimeout(() => resolve({ initial, filtered: document.querySelectorAll('.project-grid .project-card').length, pressed: buttons.find(button => button.textContent.includes('Desktop Applications')).getAttribute('aria-pressed') }), 150));
})()`);
check(portfolio.initial === 20 && portfolio.filtered === 1 && portfolio.pressed === "true", "portfolio filter updates results and pressed state");

await navigate("/locations/visakhapatnam/", 390);
const faq = await evaluate(`(() => {
  const item = document.querySelector('.faq-list details:not([open])');
  item.querySelector('summary').click();
  return { opened: item.open, hasAnswer: Boolean(item.querySelector('p')?.textContent?.trim()) };
})()`);
check(faq.opened && faq.hasAnswer, "local FAQ opens with an answer");

await navigate("/contact/", 390);
const form = await evaluate(`(async () => {
  const form = document.querySelector('.enquiry-form');
  const emptyInvalid = !form.checkValidity();
  function fill(message = 'A genuine test project description for Clientoza Digital.') {
    form.elements.namedItem('name').value = 'QA Test';
    form.elements.namedItem('email').value = 'qa@example.com';
    form.elements.namedItem('phone').value = '+91 98765 43210';
    form.elements.namedItem('service').value = 'Website Development';
    form.elements.namedItem('message').value = message;
    form.elements.namedItem('consent').checked = true;
  }
  fill();
  const valid = form.checkValidity();
  form.elements.namedItem('email').value = 'not-an-email';
  const badEmailRejected = !form.checkValidity();
  form.elements.namedItem('email').value = 'qa@example.com';
  form.elements.namedItem('phone').value = '1234567';
  const badPhoneRejected = !form.checkValidity();
  form.elements.namedItem('phone').value = '+91 98765 43210';
  window.__qaCalls = [];
  window.fetch = async (url, options) => {
    window.__qaCalls.push({ url, body: JSON.parse(options.body) });
    return new Response(JSON.stringify({ success: false }), { status: 400, headers: { 'Content-Type': 'application/json' } });
  };
  form.requestSubmit();
  await new Promise(resolve => setTimeout(resolve, 150));
  const rejected = { error: Boolean(form.querySelector('.form-feedback-error')), preserved: form.elements.namedItem('name').value === 'QA Test', requests: window.__qaCalls.length };
  window.fetch = async (url, options) => {
    window.__qaCalls.push({ url, body: JSON.parse(options.body) });
    return new Response(JSON.stringify({ success: true }), { status: 200, headers: { 'Content-Type': 'application/json' } });
  };
  form.requestSubmit();
  await new Promise(resolve => setTimeout(resolve, 150));
  const accepted = { success: Boolean(form.querySelector('.form-feedback-success')), cleared: form.elements.namedItem('name').value === '', requests: window.__qaCalls.length, recipient: window.__qaCalls.at(-1)?.url, service: window.__qaCalls.at(-1)?.body?.service_required };
  fill();
  form.requestSubmit();
  await new Promise(resolve => setTimeout(resolve, 100));
  const duplicate = { error: form.querySelector('.form-feedback-error')?.textContent || '', requests: window.__qaCalls.length };
  fill('A different project brief that should survive a network error.');
  window.fetch = async () => { throw new Error('Network unavailable'); };
  form.requestSubmit();
  await new Promise(resolve => setTimeout(resolve, 150));
  const network = { error: Boolean(form.querySelector('.form-feedback-error')), preserved: form.elements.namedItem('message').value.startsWith('A different project') };
  return { emptyInvalid, valid, badEmailRejected, badPhoneRejected, rejected, accepted, duplicate, network };
})()`);
check(form.emptyInvalid && form.valid && form.badEmailRejected && form.badPhoneRejected, "form required, email and phone validation");
if (!(form.emptyInvalid && form.valid && form.badEmailRejected && form.badPhoneRejected)) console.log("form validation details:", { emptyInvalid: form.emptyInvalid, valid: form.valid, badEmailRejected: form.badEmailRejected, badPhoneRejected: form.badPhoneRejected });
check(form.rejected.error && form.rejected.preserved && form.rejected.requests === 1, "provider error is shown and fields remain");
check(form.accepted.success && form.accepted.cleared && form.accepted.requests === 2 && form.accepted.recipient === "https://formsubmit.co/ajax/clientozadigital@gmail.com" && form.accepted.service === "Website Development", "provider success is shown only after accepted response");
check(form.duplicate.error.includes("just sent") && form.duplicate.requests === 2, "rapid duplicate submission is blocked");
check(form.network.error && form.network.preserved, "network failure preserves form fields");

await navigate("/startups/", 390);
const startup = await evaluate(`(async () => {
  const menu = document.querySelector('.mobile-nav');
  menu.querySelector('summary').click();
  const mobileLink = menu.querySelector('a[href="/startups/"]');
  const faq = document.querySelector('.startup-faq details');
  faq.querySelector('summary').click();
  const routes = {
    packageActions: [...document.querySelectorAll('.startup-package .button')].every(link => link.getAttribute('href') === '#startup-enquiry'),
    services: document.querySelectorAll('.startup-service-grid a').length,
    projects: document.querySelectorAll('.startup-project-grid article').length,
    whatsapp: [...document.querySelectorAll('.startup-enquiry-contact a')].some(link => link.href.startsWith('https://wa.me/917095090938')),
    email: [...document.querySelectorAll('.startup-enquiry-contact a')].some(link => link.href === 'mailto:clientozadigital@gmail.com'),
  };
  const form = document.querySelector('.startup-enquiry .enquiry-form');
  const initiallyInvalid = !form.checkValidity();
  form.elements.namedItem('name').value = 'Startup QA Test';
  form.elements.namedItem('email').value = 'startup-qa@example.com';
  form.elements.namedItem('phone').value = '+91 98765 43210';
  form.elements.namedItem('company').value = 'Example Startup';
  form.elements.namedItem('service').value = 'Business Website';
  form.elements.namedItem('budget').value = 'Under ₹5,000';
  form.elements.namedItem('message').value = 'We need a simple website with services and contact information.';
  form.elements.namedItem('consent').checked = true;
  const valid = form.checkValidity();
  let request;
  window.fetch = async (url, options) => {
    request = { url, body: JSON.parse(options.body) };
    return new Response(JSON.stringify({ success: true }), { status: 200, headers: { 'Content-Type': 'application/json' } });
  };
  form.requestSubmit();
  await new Promise(resolve => setTimeout(resolve, 180));
  return { mobileLink: Boolean(mobileLink), faqOpen: faq.open, routes, initiallyInvalid, valid, request, success: Boolean(form.querySelector('.form-feedback-success')), cleared: form.elements.namedItem('name').value === '' };
})()`);
check(startup.mobileLink && startup.faqOpen, "startup navigation and FAQ work on mobile");
check(startup.routes.packageActions && startup.routes.services === 9 && startup.routes.projects === 6 && startup.routes.whatsapp && startup.routes.email, "startup package, service, project and contact links are present");
check(startup.initiallyInvalid && startup.valid && startup.success && startup.cleared, "startup form validates, confirms and clears after provider acceptance");
check(startup.request?.url === "https://formsubmit.co/ajax/clientozadigital@gmail.com" && startup.request?.body?._subject === "New Startup Enquiry - Clientoza Digital" && startup.request?.body?.service_required === "Business Website" && startup.request?.body?.enquiry_source === "startups", "startup form sends its source and service to the configured hosted provider");

socket.close();
