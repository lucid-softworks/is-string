import { describe, expect, it } from "vitest";

import { isString } from "../src/index.js";

describe("isString", () => {
  it.each([
    ["value", true],
    ["", true],
    [42, false],
    [new String("value"), false],
  ])("checks %j", (value, expected) => {
    expect(isString(value)).toBe(expected);
  });
});
