import assert from "node:assert/strict";
import { registerHooks } from "node:module";
import test from "node:test";

// Exercise the same server action as the listing form, with no network or DB access.
const queued = [];
const inserted = [];
const sent = [];
const fake = {
  after(callback) { queued.push(callback); },
  directorySignIn() { return { connected: true }; },
  createAnonClient() {
    return { from(table) {
      assert.equal(table, "submissions");
      return { async insert(row) { inserted.push(row); return { error: fake.insertError }; } };
    } };
  },
  insertError: null,
};
globalThis.__dirtyAlertTest = fake;

const mocks = new Map([
  ["server-only", "export {};"],
  ["next/server", "export const after = globalThis.__dirtyAlertTest.after;"],
  ["./directory-auth", "export const directorySignIn = globalThis.__dirtyAlertTest.directorySignIn;"],
  ["./supabase/server", "export const createAnonClient = globalThis.__dirtyAlertTest.createAnonClient;"],
]);
const hook = registerHooks({
  resolve(specifier, context, nextResolve) {
    const mock = mocks.get(specifier);
    if (mock) return { shortCircuit: true, url: `data:text/javascript,${encodeURIComponent(mock)}` };
    if (specifier.startsWith("./") && context.parentURL?.endsWith("/app/submissions.ts") && !specifier.endsWith(".ts")) {
      return nextResolve(`${specifier}.ts`, context);
    }
    return nextResolve(specifier, context);
  },
});
const { saveSubmission } = await import("../app/submissions.ts");
hook.deregister();

function form() {
  const formData = new FormData();
  for (const [key, value] of Object.entries({
    kind: "event", name: "INTERNAL TEST: Lagos Trivia", city: "Lagos", dates: "13 December 2026",
    venue: "Example venue", email: "private@example.invalid", link: "https://example.invalid/private",
  })) formData.set(key, value);
  return formData;
}

test("saved public-form pending event alerts only our inbox, without private fields", async (t) => {
  t.mock.method(globalThis, "fetch", async (url, options) => {
    sent.push({ url, options });
    return new Response(null, { status: 200 });
  });
  process.env.BREVO_API_KEY = "fake-key-never-sent";
  process.env.SUBMISSION_ALERT_FROM_EMAIL = "example@example.invalid";
  try {
    assert.equal((await saveSubmission({ status: "idle" }, form())).status, "saved");
    assert.equal(inserted[0].status, "unpublished");
    assert.equal(queued.length, 1);
    assert.equal(sent.length, 0);
    await queued.shift()();
    assert.equal(sent.length, 1);
    assert.equal(sent[0].url, "https://api.brevo.com/v3/smtp/email");
    const body = JSON.parse(sent[0].options.body);
    assert.deepEqual(body.to, [{ email: "hello@dirtydecember.info" }]);
    assert.equal(body.sender.email, "example@example.invalid");
    assert.equal(sent[0].options.headers["api-key"], "fake-key-never-sent");
    assert.match(body.textContent, /INTERNAL TEST: Lagos Trivia/);
    assert.match(body.textContent, /admin\?section=approvals&tab=pending/);
    assert.doesNotMatch(body.textContent, /private|example\.invalid/);
  } finally {
    delete process.env.BREVO_API_KEY;
    delete process.env.SUBMISSION_ALERT_FROM_EMAIL;
  }
});

test("validation and insert failures do not queue emails", async () => {
  const invalid = form();
  invalid.delete("name");
  assert.equal((await saveSubmission({ status: "idle" }, invalid)).status, "error");
  fake.insertError = new Error("fake insert failure");
  try {
    assert.equal((await saveSubmission({ status: "idle" }, form())).status, "error");
    assert.equal(queued.length, 0);
  } finally {
    fake.insertError = null;
  }
});

test("unconfigured alerts make no provider call", async (t) => {
  t.mock.method(globalThis, "fetch", async () => assert.fail("Unexpected fetch"));
  assert.equal((await saveSubmission({ status: "idle" }, form())).status, "saved");
  await queued.shift()();
  assert.equal(globalThis.fetch.mock.callCount(), 0);
});

test("provider exception is isolated and logs no private payload", async (t) => {
  t.mock.method(globalThis, "fetch", async () => { throw new Error("provider internal response"); });
  const warn = t.mock.method(console, "warn", () => {});
  process.env.BREVO_API_KEY = "fake-key-never-sent";
  process.env.SUBMISSION_ALERT_FROM_EMAIL = "example@example.invalid";
  try {
    assert.equal((await saveSubmission({ status: "idle" }, form())).status, "saved");
    await queued.shift()();
    assert.deepEqual(warn.mock.calls[0].arguments, ["Dirty December submission alert request failed"]);
  } finally {
    delete process.env.BREVO_API_KEY;
    delete process.env.SUBMISSION_ALERT_FROM_EMAIL;
  }
});
