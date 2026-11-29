# Unit testing intro

## CI Status

[![CI](./.github/workflows/ci.yml/badge.svg)](./.github/workflows/ci.yml)

## Project Structure

```
intro/
├── src/
│   └── index.js          # Source code
├── tests/
│   └── index.test.js     # Test suite
└── package.json
```

PLAN

## 1. Refactor throw tests with it.each

```js
it.each([
  [12, "a number"],
  [true, "a boolean"],
  [null, "null"],
  [undefined, "undefined"],
  [{ name: "Bob" }, "an object"],
  [[1, 2, 3], "an array"],
])("throws when passed %s (%s)", (input) => {
  expect(() => sayHello(input)).toThrow(ERROR_MESSAGES.stringError);
});
```

changing
to change

srg
