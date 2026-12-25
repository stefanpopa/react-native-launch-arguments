# API

```ts
import { LaunchArguments } from '@adeptus_artifex/react-native-launch-arguments';
```

## Getters

```ts
getString(key: string, defaultValue?: string): string | undefined
getNumber(key: string, defaultValue?: number): number | undefined
getBoolean(key: string, defaultValue?: boolean): boolean | undefined
```

They return the default if the argument is missing or can't be converted, or `undefined` without a default. With a default, the TypeScript type doesn't include `undefined`.

| Getter | Accepts |
|---|---|
| `getString` | Strings exactly as they were passed. Numbers and booleans become strings |
| `getNumber` | Numbers and strings that contain a number, such as `"1e5"` |
| `getBoolean` | `true`/`false`, `1`/`0` and `yes`/`no`, in upper or lower case |

## `value()`

```ts
value<T extends object = Record<string, LaunchArgumentValue>>(): T
```

Returns all arguments. Strings that contain JSON are converted:

| Passed | Result |
|---|---|
| `"true"` | `true` |
| `"3000"` | `3000` |
| `'{"a":1}'` | `{ a: 1 }` |
| `"staging"` | `"staging"` |
| `"1e5"`, `"1.0"`, `"12345678901234567890"` | Unchanged |

A number stays a string if converting it would change how it is written.

You can pass your own type. It is not checked at runtime:

```ts
const { env } = LaunchArguments.value<{ env?: string }>();
```

## `raw()`

```ts
raw(): RawLaunchArguments
```

Returns all arguments without converting strings.

## `addListener()`

```ts
addListener(listener: (args: Record<string, LaunchArgumentValue>) => void): { remove(): void }
```

Android only. Calls the listener with the arguments of each new intent, converted like in `value()`. See [New intents on Android](../guide/new-intents).

## Types

The package exports `LaunchArgumentsType`, `LaunchArgumentValue`, `LaunchArgumentsListener`, `LaunchArgumentsSubscription`, `RawLaunchArguments` and `RawLaunchArgumentValue`.
