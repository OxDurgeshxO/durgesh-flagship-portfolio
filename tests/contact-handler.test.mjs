import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import ts from 'typescript';

// Runs the real Pages Function against fake Resend, Turnstile and KV. Transpiled here because
// CI uses Node 20, which cannot import TypeScript directly.
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'contact-'));
const compile = (from, to) => {
  const js = ts.transpileModule(fs.readFileSync(from, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
  }).outputText;
  fs.writeFileSync(path.join(dir, to), js.replace(/(['"])[./]+\/lib\/api\/guards\1/, "'./guards.mjs'"));
};
compile('lib/api/guards.ts', 'guards.mjs');
compile('functions/api/contact.ts', 'contact.mjs');
const { onRequestPost } = await import(pathToFileURL(path.join(dir, 'contact.mjs')).href);
fs.rmSync(dir, { recursive: true, force: true });

/** KV double with the documented limit of one write per second to the same key. */
function fakeKV({ broken = false } = {}) {
  const data = new Map();
  const lastWrite = new Map();
  return {
    get: async (key) => data.get(key) ?? null,
    put: async (key, value) => {
      if (broken || Date.now() - (lastWrite.get(key) ?? 0) < 1000) throw new Error('KV PUT failed: 429');
      lastWrite.set(key, Date.now());
      data.set(key, value);
    },
  };
}

const VALID = { name: 'Ada', email: 'ada@example.com', message: 'Hello there' };

async function send({ body = VALID, env = {}, resend = 200, turnstile = true, raw, origin } = {}) {
  const calls = { resend: 0, turnstile: 0 };
  const realFetch = globalThis.fetch;
  globalThis.fetch = async (url, init) => {
    if (String(url).includes('turnstile')) {
      calls.turnstile += 1;
      return Response.json({ success: turnstile });
    }
    calls.resend += 1;
    assert.ok(init.signal, 'the Resend call must have a timeout');
    if (resend === 'down') throw new TypeError('network down');
    return Response.json({ message: 'detail from provider' }, { status: resend });
  };
  try {
    const res = await onRequestPost({
      request: new Request('https://example.com/api/contact', {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'cf-connecting-ip': '203.0.113.9', ...(origin && { origin }) },
        body: raw ?? JSON.stringify(body),
      }),
      env: { RESEND_API_KEY: 'test', RATE_LIMIT: fakeKV(), ...env },
    });
    return { status: res.status, json: await res.json(), calls };
  } finally {
    globalThis.fetch = realFetch;
  }
}

test('Contact handler', async (t) => {
  t.mock.method(console, 'warn', () => {});
  t.mock.method(console, 'error', () => {});

  await t.test('reports success only when Resend accepts the email', async () => {
    const r = await send();
    assert.equal(r.status, 200);
    assert.equal(r.json.success, true);
    assert.equal(r.calls.resend, 1);
  });

  for (const resend of [401, 429, 500, 'down']) {
    await t.test(`returns 502 when Resend answers ${resend}`, async () => {
      const r = await send({ resend });
      assert.equal(r.status, 502);
      assert.ok(r.json.error);
      assert.ok(!JSON.stringify(r.json).includes('detail from provider'), 'must not leak provider details');
    });
  }

  await t.test('returns 503 when no email key is configured', async () => {
    const r = await send({ env: { RESEND_API_KEY: undefined } });
    assert.equal(r.status, 503);
    assert.equal(r.calls.resend, 0);
  });

  await t.test('a burst from one IP cannot get past the limit', async () => {
    const RATE_LIMIT = fakeKV();
    let accepted = 0;
    for (let i = 0; i < 50; i += 1) {
      if ((await send({ env: { RATE_LIMIT } })).status === 200) accepted += 1;
    }
    assert.ok(accepted >= 1 && accepted <= 5, `accepted ${accepted} of 50`);
  });

  await t.test('sends nothing when the limiter cannot run', async () => {
    for (const RATE_LIMIT of [undefined, fakeKV({ broken: true })]) {
      const r = await send({ env: { RATE_LIMIT } });
      assert.equal(r.status, 503);
      assert.equal(r.calls.resend, 0);
    }
  });

  await t.test('checks Turnstile once a secret is configured', async () => {
    const env = { TURNSTILE_SECRET_KEY: 'test' };
    const missing = await send({ env });
    assert.equal(missing.status, 403);
    assert.equal(missing.calls.turnstile, 0);

    const rejected = await send({ env, turnstile: false, body: { ...VALID, turnstileToken: 'bad' } });
    assert.equal(rejected.status, 403);
    assert.equal(rejected.calls.resend, 0);

    const passed = await send({ env, body: { ...VALID, turnstileToken: 'ok' } });
    assert.equal(passed.status, 200);
  });

  await t.test('accepts posts only from its own site', async () => {
    assert.equal((await send({ origin: 'https://example.com' })).status, 200);
    for (const origin of ['https://durgeshdsinha.com', 'https://www.durgeshdsinha.com', 'https://other.pages.dev']) {
      const r = await send({ origin });
      assert.equal(r.status, 403, origin);
      assert.equal(r.calls.resend, 0);
    }
  });

  await t.test('rejects oversized and malformed bodies', async () => {
    assert.equal((await send({ raw: JSON.stringify({ ...VALID, extra: 'x'.repeat(25_000) }) })).status, 413);
    assert.equal((await send({ raw: '{nope' })).status, 400);
    assert.equal((await send({ body: { ...VALID, email: 'nope' } })).status, 400);
  });
});
