import assert from "node:assert/strict";
import test from "node:test";
import { searchWeb } from "../search.mjs";

const token = "fixture-search-key", input = { query: "  a fixture query  ", page: "2", confirmed: true };

test("search sends one fixed-origin web request and keeps original safe links", async () => {
  let count = 0;
  const results = await searchWeb(token, input, async (url, options) => {
    count++;
    assert.equal(url, "https://api.acedata.cloud/serp/google");
    assert.equal(options.method, "POST");
    assert.equal(options.headers.Authorization, `Bearer ${token}`);
    assert.equal(options.redirect, "error");
    assert.deepEqual(JSON.parse(options.body), { query: "a fixture query", type: "search", number: 10, page: 2 });
    return Response.json({ organic: [
      { title: `<em>Title</em> ${token}`, link: "https://example.invalid/original", snippet: "Quoted search snippet" },
      { link: "javascript:alert(1)" },
      { link: `https://example.invalid/hidden/${token}` },
      { link: "https://example.invalid/signed?token=redacted" },
    ] });
  });
  assert.equal(count, 1);
  assert.deepEqual(results, [{ title: "<em>Title</em> [redacted]", url: "https://example.invalid/original", snippet: "Quoted search snippet" }]);
});

test("search handles no results, preflight validation and API permission failures", async () => {
  const shouldNotFetch = () => assert.fail("Invalid local input sent an API request");
  for (const [key, fields] of [["", input], [token, { ...input, confirmed: false }],
    [token, { ...input, query: `contains ${token}` }], [token, { ...input, page: "101" }]]) {
    await assert.rejects(searchWeb(key, fields, shouldNotFetch));
  }
  assert.deepEqual(await searchWeb(token, input, async () => Response.json({ organic: [] })), []);
  await assert.rejects(searchWeb(token, input, async () => Response.json({ organic: "malformed" })), /Unexpected search response/);
  await assert.rejects(searchWeb(token, input, async () => Response.json({ error: token }, { status: 403 })),
    (error) => error.status === 403 && !error.message.includes(token));
  await assert.rejects(searchWeb(token, input, async () => { throw new Error("offline"); }), /Search outcome is unknown/);
});
