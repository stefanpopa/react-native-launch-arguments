# Getting started

## Requirements

React Native 0.87, 0.88 or 0.89, the versions React Native [currently supports](https://reactnative.dev/docs/releases). Older versions may work, but are not tested.

## Install

::: code-group

```sh [npm]
npm install @adeptus_artifex/react-native-launch-arguments
```

```sh [yarn]
yarn add @adeptus_artifex/react-native-launch-arguments
```

:::

For iOS, then install the native dependencies the way your app does it:

::: code-group

```sh [Swift Package Manager]
npx react-native spm
```

```sh [CocoaPods]
cd ios && pod install
```

:::

New apps use Swift Package Manager by default since React Native 0.89. If your app has an `ios/Podfile` and you never ran `react-native spm`, it uses CocoaPods.

Rebuild the app afterwards. Reloading the JavaScript is not enough, because the library contains native code.

## Read an argument

```ts
import { LaunchArguments } from '@adeptus_artifex/react-native-launch-arguments';

const env = LaunchArguments.getString('env', 'production');
const port = LaunchArguments.getNumber('port', 8081);
const debug = LaunchArguments.getBoolean('debug', false);
```

## Launch with arguments

::: code-group

```sh [iOS simulator]
xcrun simctl launch booted com.yourapp --env=staging --port=3000 --debug
```

```sh [Android]
adb shell am start -n com.yourapp/.MainActivity --es env staging --ei port 3000 --ez debug true
```

:::

If the app is already running, stop it first. See [Passing arguments](./passing-arguments) for the details and [Security](./security) before you use arguments in a production build.
