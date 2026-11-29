import { describe, expect, it } from "vitest";
import { sayHello } from "../src";
import { ERROR_MESSAGES } from "../src/assets/error-messages";

describe("Hello to Bob", () => {
  it("returns 'Hello , Bob!' when sayHello is called with 'Bob'", () => {
    const result = sayHello("Bob");
    expect(result).toBe("Hello BOB");
  });

  it.each([
    [12, "a number"],
    [null, "a null value"],
  ])("throws when passed baby the %s (%s)", (input) => {
    expect(() => sayHello(input)).toThrow(ERROR_MESSAGES.stringError);
  });
});
