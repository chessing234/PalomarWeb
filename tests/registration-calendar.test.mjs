import assert from "node:assert/strict";
import test from "node:test";
import { firstRegistrationDay, registrationDay } from "../assets/registry-dates.mjs";

test("both registration days require calendar dates", () => {
  for (const day of ["2026-02-29", "2024-04-31", "2026-13-01"]) {
    assert.throws(() => firstRegistrationDay("PALOMAR-" + day + "-000001"), /identifier/);
    assert.throws(() => registrationDay(day + "T00:00:00Z"), /registration date/);
  }
  assert.equal(firstRegistrationDay("PALOMAR-2024-02-29-000001"), "2024-02-29");
  assert.equal(registrationDay("2024-02-29T23:59:59Z"), "2024-02-29");
});
