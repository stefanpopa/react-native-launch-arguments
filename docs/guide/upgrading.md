# Upgrading to 0.2

Version 0.2 adds the typed getters, `raw()`, `addListener()`, a Jest mock and support for Swift Package Manager. It also fixes how arguments are parsed, which changes some results.

## iOS

| Arguments | Before | Now |
|---|---|---|
| `--api-url=x` | `{ apiurl: "x" }` | `{ "api-url": "x" }` |
| `--env staging` | `{ env: "staging", staging: true }` | `{ env: "staging" }` |
| `--url=https://x.com?a=b` | `{ url: "https://x.com?a" }` | `{ url: "https://x.com?a=b" }` |
| `--offset -5` | `{ offset: true, … }` | `{ offset: -5 }` |
| `-key -other` | `key` is `"-other"` | `{ key: true, other: true }` |

If your code reads a name without its dashes, such as `apiurl`, change it to `api-url`. To pass a value that starts with a dash and is not a number, use `=`.

## Android

Long, float and array extras used to be `null` and now have their value.

## Both platforms

- `value()` keeps a number as a string if converting it would change how it is written, such as `1e5`, `1.0` or a very long ID. Use `getNumber()` to convert it anyway.
- The default type of `value()` now includes all the types it can return. If TypeScript reports an error, use a getter or pass your own type: `value<MyArguments>()`.
