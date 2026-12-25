# Passing arguments

## iOS simulator

```sh
xcrun simctl launch --terminate-running-process booted com.yourapp --env=staging --debug
```

`--terminate-running-process` restarts the app if it is running. iOS only passes arguments when the process starts.

## Xcode

Open **Product > Scheme > Edit Scheme**, select **Run** and add your arguments under **Arguments Passed On Launch**, for example `--env=staging`.

## Android

```sh
adb shell am start -S -n com.yourapp/.MainActivity --es env staging --ez debug true
```

`-S` stops the app first. Without it, a running app receives a [new intent](./new-intents) instead.

The option sets the type of the value:

| Option | Type | Example |
|---|---|---|
| `--es` | String | `--es env staging` |
| `--ez` | Boolean | `--ez debug true` |
| `--ei` | Integer | `--ei port 3000` |
| `--el` | Long | `--el timestamp 1700000000000` |
| `--ef` | Float | `--ef ratio 0.5` |
| `--esa` | Array of strings | `--esa flags a,b` |
| `--eia` | Array of integers | `--eia ids 1,2` |

::: tip Quoting
`adb shell` passes the command to a second shell on the device. Quote the whole command if a value contains spaces or characters such as `&`:

```sh
adb shell "am start -S -n com.yourapp/.MainActivity --es url 'https://example.com?a=1&b=2'"
```
:::
