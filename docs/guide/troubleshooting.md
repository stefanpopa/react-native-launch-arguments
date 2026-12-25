# Troubleshooting

## The native module is missing

If you see this warning, there are no launch arguments because the app doesn't contain the native code:

> the native module is missing, so there are no launch arguments

- Rebuild the app. Reloading the JavaScript is not enough.
- On iOS, first run `npx react-native spm` or `pod install`. See [Install](./getting-started#install).
- In Jest, use the [mock](./jest).

## The arguments are empty

- The app was already running. Restart it with the options in [Passing arguments](./passing-arguments).
- On Android, the app was [started in the background](./new-intents#apps-started-in-the-background).
- On web, there are never any launch arguments.

## `Package.swift is missing for library`

Versions before 0.2 don't support Swift Package Manager. Update the library and run `npx react-native spm` again.

## The app closes on launch when built with Xcode 27

Apps built with the iOS 27 SDK must use the `UIScene` life cycle. Apps created with React Native 0.87 or older don't. This is not specific to this library. Add a scene delegate to your app, like the [example app](https://github.com/stefanpopa/react-native-launch-arguments/blob/main/example/ios/ReactNativeLaunchArgumentsExample/AppDelegate.swift) does.

## Something else

[Open an issue](https://github.com/stefanpopa/react-native-launch-arguments/issues) with the command you launch the app with and the output of `LaunchArguments.raw()`.
