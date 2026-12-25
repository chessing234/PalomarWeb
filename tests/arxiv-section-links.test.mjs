import assert from "node:assert/strict";
import test from "node:test";
import { entryReferenceLinks } from "../assets/bibliography.mjs";

test("section and page references remain distinct from the paper", () => {
  const root = "https://arxiv.org/";
  const links = entryReferenceLinks({
    mathematical_sources: [
      "arXiv:2401.12345", root + "pdf/2401.12345.pdf",
      root + "pdf/2401.12345.pdf#page=4", root + "html/2401.12345#S2",
    ].map((identifier) => ({ identifier, relationship: "source" })),
    related_formalizations: [],
  });
  assert.deepEqual(links.map(({ href }) => href.href), [
    root + "abs/2401.12345", root + "pdf/2401.12345.pdf#page=4", root + "html/2401.12345#S2",
  ]);
});
