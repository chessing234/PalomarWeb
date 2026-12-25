import assert from "node:assert/strict";
import test from "node:test";
import { abstractSegments } from "../assets/presentation-text.mjs";

test("unpaired backticks on different lines remain literal", () => {
  for (const separator of ["\r", "\n", "\r\n", "\u2028", "\u2029"]) {
    const text = "`first" + separator + "second`";
    assert.deepEqual(abstractSegments(text), [{ kind: "prose", text }]);
  }
  assert.deepEqual(abstractSegments("`x = y`"), [{ kind: "code", text: "x = y" }]);
});
