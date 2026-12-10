import { describe, expect, it } from "vitest";
import { sayHello } from "../src/index.js";
import { ERROR_MESSAGES } from "../src/assets/error-messages.js";

describe("sayHello", () => {
  it("returns 'Hello BOB' when sayHello is called with 'Bob'", () => {
    const result = sayHello("Bob");
    expect(result).toBe("Hello BOB");
  });

  it("handles empty strings", () => {
    expect(sayHello("")).toBe("Hello ");
  });

  it("throws an error if not passed a string (number)", () => {
    expect(() => sayHello(12)).toThrow(ERROR_MESSAGES.stringError);
  });

  it("throws when passed a boolean", () => {
    expect(() => sayHello(true)).toThrow(ERROR_MESSAGES.stringError);
  });

  it("throws when passed null", () => {
    expect(() => sayHello(null)).toThrow(ERROR_MESSAGES.stringError);
  });

  it("throws when passed no argument", () => {
    expect(() => sayHello()).toThrow(ERROR_MESSAGES.stringError);
  });

  it("throws when passed an object", () => {
    expect(() => sayHello({ name: "Bob" })).toThrow(ERROR_MESSAGES.stringError);
  });
});
