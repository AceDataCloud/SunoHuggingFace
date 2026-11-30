import assert from "node:assert/strict";
import test from "node:test";
import { createMediaClient } from "../studio/runtime.mjs";
import { prepareRequest } from "../studio/services.mjs";

const textInput = { mode: "text", model: "wan2.6-t2v", prompt: "A paper boat at sunrise" };

test("Wan submits one explicit text-to-video model and rejects substitutes", () => {
  assert.deepEqual(prepareRequest("wan", textInput), {
    path: "/wan/videos",
    body: {
      model: "wan2.6-t2v", action: "text2video", prompt: textInput.prompt,
      duration: 5, resolution: "720P", ratio: "16:9", async: true,
    },
  });
  assert.throws(() => prepareRequest("wan", { ...textInput, model: "wan2.6-i2v" }), /model/);
  assert.throws(() => prepareRequest("wan", { ...textInput, mode: "reference" }), /operation/);
});

test("Wan creation and lookup keep the original ID and render the terminal video", async () => {
  const taskId = "wan-fixture-task", videoUrl = "https://example.invalid/wan-fixture.webm";
  const calls = [];
  const client = createMediaClient("wan", async (url, options) => {
    calls.push({ url, method: options.method, body: JSON.parse(options.body) });
    assert.equal(options.headers.Authorization, "Bearer local-wan-fixture-token");
    if (url === "https://api.acedata.cloud/wan/videos") {
      return Response.json({ task_id: taskId });
    }
    assert.equal(url, "https://api.acedata.cloud/wan/tasks");
    return Response.json({ id: taskId, finished_at: 20, response: { success: true, state: "completed", video_url: videoUrl } });
  });
  assert.deepEqual(await client.generate("local-wan-fixture-token", textInput), {
    status: "pending", taskId, traceId: "", media: [],
  });
  assert.deepEqual(await client.retrieve("local-wan-fixture-token", taskId), {
    status: "succeeded", taskId, traceId: "", media: [{ kind: "video", title: "Wan result", url: videoUrl }],
  });
  assert.deepEqual(calls.map(call => call.method), ["POST", "POST"]);
  assert.deepEqual(calls.map(call => call.body), [prepareRequest("wan", textInput).body, { action: "retrieve", id: taskId }]);
});
