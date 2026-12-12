import { describe, expect, it } from "vitest";
import { sayHello } from "../src/index.js";
import { ERROR_MESSAGES } from "../src/assets/error-messages.js";
import {
  createUser,
  formatUser,
  addSkill,
  findUserByEmail,
  filterUsersByCountry,
} from "../src/users.js";
import {
  createPost,
  getPostsByAuthor,
  countPostsByAuthor,
} from "../src/posts.js";

describe("Hello to Bob", () => {
  it("returns 'Hello BOB' when sayHello is called with 'Bob'", () => {
    const result = sayHello("Bob");
    expect(result).toBe("Hello BOB");
  });

  it.each([
    [12, "a number"],
    [true, "a boolean"],
    [null, "null"],
    [undefined, "undefined"],
    [{ name: "Bob" }, "an object"],
    [[1, 2, 3], "an array"],
  ])("throws when passed baby the %s (%s)", (input) => {
    expect(() => sayHello(input)).toThrow(ERROR_MESSAGES.stringError);
  });
});

describe("Users", () => {
  it("creates a user with exact shape and default values", () => {
    const user = createUser({
      name: "Alice",
      email: "alice@example.com",
    });

    expect(user).toEqual({
      id: expect.any(Number),
      name: "Alice",
      email: "alice@example.com",
      address: {
        city: null,
        country: null,
      },
      skills: [],
      avatar: null,
    });
  });

  it("sets nested address properties verified via toHaveProperty", () => {
    const user = createUser({
      name: "Alice",
      email: "alice@example.com",
      address: { city: "Paris", country: "France" },
      skills: ["JS"],
      avatar: "alice.png",
    });

    expect(user).toHaveProperty("address.city", "Paris");
    expect(user).toHaveProperty("address.country", "France");
  });

  it("formats a user with only id, name, and email", () => {
    const user = createUser({
      name: "Alice",
      email: "alice@example.com",
      address: { city: "Paris", country: "France" },
      skills: ["JS"],
      avatar: "alice.png",
    });

    const formatted = formatUser(user);

    expect(formatted).toMatchObject({
      id: user.id,
      name: "Alice",
      email: "alice@example.com",
    });
    expect(formatted.address).toBeUndefined();
    expect(formatted.skills).toBeUndefined();
    expect(formatted.avatar).toBeUndefined();
  });

  it("adds a skill without mutating the original user", () => {
    const user = createUser({
      name: "Alice",
      email: "alice@example.com",
      skills: ["JS"],
    });

    const updated = addSkill(user, "Vitest");

    expect(updated.skills).toContain("Vitest");
    expect(updated.skills).toHaveLength(2);
    expect(user.skills).toHaveLength(1);
  });

  it("finds a user by email", () => {
    const alice = createUser({ name: "Alice", email: "alice@example.com" });
    const bob = createUser({ name: "Bob", email: "bob@example.com" });

    const found = findUserByEmail([alice, bob], "bob@example.com");

    expect(found).toMatchObject({
      name: "Bob",
      email: "bob@example.com",
    });
  });

  it("returns null when no user matches the email", () => {
    const alice = createUser({ name: "Alice", email: "alice@example.com" });

    expect(findUserByEmail([alice], "missing@example.com")).toBeNull();
  });

  it("filters users by country", () => {
    const alice = createUser({
      name: "Alice",
      email: "alice@example.com",
      address: { city: "Paris", country: "France" },
    });
    const bob = createUser({
      name: "Bob",
      email: "bob@example.com",
      address: { city: "Lyon", country: "France" },
    });
    const charlie = createUser({
      name: "Charlie",
      email: "charlie@example.com",
      address: { city: "Berlin", country: "Germany" },
    });

    const frenchUsers = filterUsersByCountry([alice, bob, charlie], "France");

    expect(frenchUsers).toHaveLength(2);
    expect(frenchUsers).toContainEqual(expect.objectContaining({ name: "Alice" }));
    expect(frenchUsers).toContainEqual(expect.objectContaining({ name: "Bob" }));
  });
});

describe("Posts", () => {
  it("creates a post with tags and a defined createdAt timestamp", () => {
    const post = createPost({
      title: "Hello Vitest",
      body: "Writing unit tests",
      authorId: 1,
      tags: ["vitest", "testing"],
    });

    expect(post).toMatchObject({
      title: "Hello Vitest",
      body: "Writing unit tests",
      authorId: 1,
    });
    expect(post.createdAt).toBeDefined();
    expect(post.tags).toContain("vitest");
    expect(post.tags).toHaveLength(2);
  });

  it("gets all posts by a specific author", () => {
    const p1 = createPost({ title: "First", body: "A", authorId: 1 });
    const p2 = createPost({ title: "Second", body: "B", authorId: 2 });
    const p3 = createPost({ title: "Third", body: "C", authorId: 1 });

    const author1Posts = getPostsByAuthor([p1, p2, p3], 1);

    expect(author1Posts).toHaveLength(2);
    expect(author1Posts).toContainEqual(expect.objectContaining({ title: "First" }));
    expect(author1Posts).toContainEqual(expect.objectContaining({ title: "Third" }));
  });

  it("counts posts by a specific author", () => {
    const p1 = createPost({ title: "First", body: "A", authorId: 1 });
    const p2 = createPost({ title: "Second", body: "B", authorId: 1 });
    const p3 = createPost({ title: "Third", body: "C", authorId: 2 });

    expect(countPostsByAuthor([p1, p2, p3], 1)).toBeGreaterThan(1);
    expect(countPostsByAuthor([p1, p2, p3], 99)).toBe(0);
  });
});