import { describe, expect, it } from "vitest";
import { sayHello } from "../src";
import { ERROR_MESSAGES } from "../src/assets/error-messages";

describe("Hello to Bob", () => {
  it("returns 'Hello , Bob!' when sayHello is called with 'Bob'", () => {
    const result = sayHello("Bob");
    expect(result).toBe("Hello, BOB!");
  });
  it("throws an error if I don't pass a string", () => {
    // const r = () => sayHello(12);
    // expect(r).toThrow("The name value needs to be a string !");
    expect(() => sayHello(12)).toThrow("The name value needs to be a string !");
  });

  it("throws when passed a boolean", () => {
    expect(() => sayHello(true)).toThrow(
      "The name value needs to be a string !",
    );
  });

  it("throws when passed null", () => {
    expect(() => sayHello(null)).toThrow(
      "The name value needs to be a string !",
    );
  });

  it("throws when passed no argument", () => {
    expect(() => sayHello()).toThrow("The name value needs to be a string !");
  });

  it("throws when passed an object", () => {
    expect(() => sayHello({ name: "Bob" })).toThrow(
      "The name value needs to be a string !",
    );
  });

  it("returns 'Hello, !' when passed an empty string", () => {
    expect(sayHello("")).toBe("Hello, !");
  });

  it("uppercases a lowercase name", () => {
    expect(sayHello("alice")).toBe("Hello, ALICE!");
  });
});
