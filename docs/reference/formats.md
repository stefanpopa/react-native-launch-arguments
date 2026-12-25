# Argument formats

## iOS

| Arguments | `raw()` |
|---|---|
| `--flag` | `{ flag: true }` |
| `--flag=value` | `{ flag: "value" }` |
| `--flag value` | `{ flag: "value" }` |
| `bareword` | `{ bareword: true }` |
| `bareword value` | `{ bareword: "value" }` |

- A single dash works the same as two.
- Dashes inside a name are kept: `--api-url=x` is `{ "api-url": "x" }`.
- Only the first `=` separates the name from the value, so values can contain `=`.
- A negative number is a value: `--offset -5`. For any other value that starts with a dash, use `=`: `--name=-x`.
- If a name is passed more than once, the last one wins.

## Android

Intent extras have a type, so most values arrive as they are.

| Extra | JavaScript |
|---|---|
| String | `string` |
| Boolean | `boolean` |
| Integer, float, double | `number` |
| Long | `number`, or `string` if JavaScript can't represent it exactly |
| Array or list of these | Array |
| Anything else | `null` |

Extras that the system or other libraries add to the intent are included too.
