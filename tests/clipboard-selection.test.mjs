import assert from "node:assert/strict";
import test from "node:test";
import { createClipboard } from "../assets/clipboard.mjs";

test("failed selection restores focus and removes the fallback", async () => {
  const events = [];
  const document = {
    activeElement: { focus() { events.push("focus"); } },
    body: { append() { events.push("append"); } },
    createElement: () => ({
      select() {},
      setSelectionRange() { throw new Error("selection unavailable"); },
      remove() { events.push("remove"); },
    }),
  };
  const { copyText } = createClipboard({ document, navigator: {} });
  assert.equal(await copyText("citation"), false);
  assert.deepEqual(events, ["append", "remove", "focus"]);
});
