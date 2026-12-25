import assert from "node:assert/strict";
import test from "node:test";
import { loadSettledBounded } from "../assets/loading.mjs";

test("immediate cancellation prevents dispatch to a signal-unaware loader", async () => {
  const controller = new AbortController();
  const calls = [];
  const pending = loadSettledBounded([1, 2, 3], (item) => calls.push(item), {
    concurrency: 2, timeoutMs: 1000, signal: controller.signal,
  });
  const reason = new Error("navigation");
  controller.abort(reason);
  assert.deepEqual(await pending, Array(3).fill({ status: "rejected", reason }));
  assert.deepEqual(calls, []);
});
