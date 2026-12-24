import { it, expect } from "vitest";
import * as domain from "./domain";
it("totals multiple units", () =>
  expect(
    domain.subtotal([{ id: 1, product: "Pin", quantity: 3, price_cents: 125 }]),
  ).toBe(375));
