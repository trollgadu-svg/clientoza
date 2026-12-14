import test from "node:test";
import assert from "node:assert/strict";
import { submitEnquiry, submissionErrorMessage } from "../lib/form-submission.ts";

const endpoint = "https://formsubmit.co/ajax/recipient@example.com";
const payload = { name: "Test", message: "A test enquiry" };

test("accepts both provider success formats, including JSON served as text/html", async t => {
  for (const success of [true, "true"]) {
    t.mock.method(globalThis, "fetch", async (url, options) => {
      assert.equal(url, endpoint);
      assert.equal(options.method, "POST");
      assert.deepEqual(JSON.parse(options.body), payload);
      return new Response(JSON.stringify({ success }), { headers: { "Content-Type": "text/html" } });
    });
    assert.deepEqual(await submitEnquiry(endpoint, payload), { accepted: true });
    t.mock.restoreAll();
  }
});

test("HTTP 200 with an activation error is not a successful enquiry", async t => {
  t.mock.method(globalThis, "fetch", async () => new Response(JSON.stringify({ success: "false", message: "This form needs Activation. We've sent you an email." })));
  assert.deepEqual(await submitEnquiry(endpoint, payload), { accepted: false, reason: "activation" });
});

test("handles rate limiting, HTML outages and invalid successful responses", async t => {
  for (const [status, body, reason] of [[429, "Too many requests", "rate-limit"], [521, "<html>Origin unavailable</html>", "provider"], [200, "<html>Challenge</html>", "provider"], [200, '{"success":false}', "provider"], [200, "null", "provider"]]) {
    t.mock.method(globalThis, "fetch", async () => new Response(body, { status }));
    assert.deepEqual(await submitEnquiry(endpoint, payload), { accepted: false, reason });
    t.mock.restoreAll();
  }
});

test("handles a rejected network request without reporting success", async t => {
  t.mock.method(globalThis, "fetch", async () => { throw new TypeError("Failed to fetch"); });
  assert.deepEqual(await submitEnquiry(endpoint, payload), { accepted: false, reason: "network" });
});

test("aborts a stalled request and explains uncertain delivery", async t => {
  let aborted = false;
  t.mock.method(globalThis, "fetch", async (_, options) => new Promise((resolve, reject) => {
    options.signal.addEventListener("abort", () => { aborted = true; reject(new DOMException("Aborted", "AbortError")); }, { once: true });
  }));
  const result = await submitEnquiry(endpoint, payload, 10);
  assert.deepEqual(result, { accepted: false, reason: "timeout" });
  assert.equal(aborted, true);
  assert.match(submissionErrorMessage(result), /couldn't confirm/i);
});

test("also times out if response headers arrive but the body stalls", async t => {
  t.mock.method(globalThis, "fetch", async (_, options) => ({
    ok: true, status: 200,
    text: () => new Promise((resolve, reject) => options.signal.addEventListener("abort", () => reject(new DOMException("Aborted", "AbortError")), { once: true })),
  }));
  assert.deepEqual(await submitEnquiry(endpoint, payload, 10), { accepted: false, reason: "timeout" });
});
