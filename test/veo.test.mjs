import assert from "node:assert/strict";
import test from "node:test";
import { createMediaClient } from "../studio/runtime.mjs";
import { prepareRequest } from "../studio/services.mjs";

const textInput = { mode: "text", model: "veo31-fast", prompt: "A mug by a window", ratio: "16:9" };
const firstFrame = "https://example.invalid/first.png";
const lastFrame = "https://example.invalid/last.png";

test("Veo keeps its native text, first-frame and two-frame request shapes", () => {
  const { path, body } = prepareRequest("veo", textInput);
  assert.equal(path, "/veo/videos");
  assert.deepEqual(body, { model: "veo31-fast", action: "text2video", prompt: textInput.prompt, aspect_ratio: "16:9", async: true });
  assert.deepEqual(prepareRequest("veo", { ...textInput, mode: "frames", firstFrame }).body,
    { ...body, action: "image2video", image_urls: [firstFrame] });
  assert.deepEqual(prepareRequest("veo", { ...textInput, mode: "frames", model: "veo31", firstFrame, lastFrame, ratio: "9:16" }).body,
    { ...body, model: "veo31", action: "image2video", image_urls: [firstFrame, lastFrame], aspect_ratio: "9:16" });
  assert.throws(() => prepareRequest("veo", { ...textInput, mode: "frames", lastFrame }), /HTTPS/);
  assert.throws(() => prepareRequest("veo", { ...textInput, model: "veo31-fast-ingredients" }), /model/);
});

test("Veo consumes an original task result without a second generation", async () => {
  const taskId = "veo-fixture-task", videoUrl = "https://example.invalid/veo-fixture.webm";
  const calls = [];
  const client = createMediaClient("veo", async (url, options) => {
    const body = JSON.parse(options.body);
    calls.push({ path: new URL(url).pathname, body });
    assert.equal(new URL(url).origin, "https://api.acedata.cloud");
    assert.equal(options.headers.Authorization, "Bearer local-veo-fixture-token");
    if (url.endsWith("/videos")) return Response.json({ task_id: taskId });
    return Response.json({ id: taskId, finished_at: 20, response: { success: true, data: [{ state: "completed", video_url: videoUrl }] } });
  });
  const pending = await client.generate("local-veo-fixture-token", { ...textInput, mode: "frames", firstFrame, lastFrame });
  assert.equal(pending.status, "pending");
  assert.equal(pending.taskId, taskId);
  const complete = await client.retrieve("local-veo-fixture-token", pending.taskId);
  assert.equal(complete.status, "succeeded");
  assert.deepEqual(complete.media, [{ kind: "video", title: "Veo result", url: videoUrl }]);
  assert.deepEqual(calls.map(call => call.path), ["/veo/videos", "/veo/tasks"]);
  assert.deepEqual(calls[0].body.image_urls, [firstFrame, lastFrame]);
  assert.deepEqual(calls[1].body, { action: "retrieve", id: taskId });
});
