# @adeptus_artifex/react-native-launch-arguments

Access launch arguments and command-line parameters in React Native iOS and Android apps.
This package is a rewrite of this: https://github.com/iamolegga/react-native-launch-arguments all credits to the original author.

**[Documentation](https://stefanpopa.github.io/react-native-launch-arguments/)**

## Installation

```sh
npm install @adeptus_artifex/react-native-launch-arguments
```

For iOS, then install the native dependencies the way your app does it:

```sh
npx react-native spm         # Swift Package Manager, the default for new apps since React Native 0.89
cd ios && pod install        # CocoaPods
```

## Supported React Native versions

Tested with React Native 0.87, 0.88 and 0.89, the versions React Native [currently supports](https://reactnative.dev/docs/releases). Older versions may work, but are not tested.

## Usage

```js
import { LaunchArguments } from '@adeptus_artifex/react-native-launch-arguments';

const env = LaunchArguments.getString('env', 'production');
const port = LaunchArguments.getNumber('port', 8081);
const debug = LaunchArguments.getBoolean('debug', false);

const all = LaunchArguments.value();
```

| Method | Returns |
|---|---|
| `getString(key, default?)` | The argument as a string, exactly as it was passed |
| `getNumber(key, default?)` | The argument as a number |
| `getBoolean(key, default?)` | The argument as a boolean. Accepts `true`/`false`, `1`/`0` and `yes`/`no` |
| `value<T>()` | All arguments, with strings converted (see below) |
| `raw()` | All arguments, without converting strings |
| `addListener(listener)` | A subscription with a `remove()` method (Android only, see below) |

The getters return the default, or `undefined` without one, if the argument is missing or has another type.

`value()` converts strings that contain JSON: `"true"` becomes `true`, `"3000"` becomes `3000` and `'{"a":1}'` becomes an object. A number stays a string if converting it would change how it is written, such as `1e5`, `1.0` or a very long ID.

### New intents on Android

Android can deliver a new intent to an app that is already running. Listeners get the arguments of each new intent that has extras. `value()` and the getters keep returning the launch arguments.

```js
const subscription = LaunchArguments.addListener((args) => {
  console.log('New arguments:', args);
});

subscription.remove();
```

If Android starts the app in the background, for example for a push message, there are no launch arguments yet. When the first activity opens with extras, `value()` and the getters are updated and the listeners are called.

## Examples

Launch your app with arguments:

```bash
# iOS
xcrun simctl launch booted com.yourapp --env=staging --debug

# Android
adb shell am start -n com.yourapp/.MainActivity --es env staging --ez debug true
```

`LaunchArguments.value()` returns:

```js
{
  env: "staging",
  debug: true
}
```

### Detox

```js
await device.launchApp({
  newInstance: true,
  launchArgs: { env: 'staging', debug: true },
});
```

### Maestro

```yaml
- launchApp:
    appId: com.yourapp
    arguments:
      env: staging
      debug: true
```

## Supported Formats

### iOS

- `--flag` → `{flag: true}`
- `--flag=value` → `{flag: "value"}`
- `--flag value` → `{flag: "value"}`
- `bareword` → `{bareword: true}`
- `bareword value` → `{bareword: "value"}`

A single dash works the same as two. Dashes inside a name are kept: `--api-url=x` → `{"api-url": "x"}`. To pass a value that starts with a dash and is not a number, use `=`.

### Android

String, boolean, integer, long, float and double extras, and arrays of them. A long that JavaScript can't represent exactly is passed as a string.

## Security

Launch arguments are not a trusted input. On Android, other apps can usually start your launcher activity with any extras they like. In production builds, don't let launch arguments select a server, skip authentication or unlock features. For example, only read them in development and test builds:

```js
const env = __DEV__ ? LaunchArguments.getString('env', 'staging') : 'production';
```

## Testing with Jest

The native module doesn't exist in Jest, so use the included mock:

```js
import { setMockLaunchArguments } from '@adeptus_artifex/react-native-launch-arguments/mock';

jest.mock('@adeptus_artifex/react-native-launch-arguments', () =>
  require('@adeptus_artifex/react-native-launch-arguments/mock')
);

beforeEach(() => setMockLaunchArguments({ env: 'staging' }));
```

`emitMockLaunchArguments(args)` calls the listeners. On web, there are never any launch arguments.

## Use Cases

- Environment switching (dev/staging/prod)
- Feature toggles and debug mode
- Testing automation with Maestro
- Runtime configuration

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for details.

## License

MIT
