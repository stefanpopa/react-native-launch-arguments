import { DeviceEventEmitter } from 'react-native';
import NativeLaunchArguments from './NativeReactNativeLaunchArguments';
import type {
  LaunchArgumentsSource,
  LaunchArgumentsUpdate,
} from './createLaunchArguments';
import { parseArgv, type RawLaunchArguments } from './parseArgv';

const UPDATE_EVENT = 'ReactNativeLaunchArgumentsUpdate';

export const source: LaunchArgumentsSource = {
  read() {
    if (!NativeLaunchArguments) {
      if (__DEV__) {
        console.warn(
          '@adeptus_artifex/react-native-launch-arguments: the native module is missing, so there are no launch arguments. ' +
            'Rebuild the app after installing the package. In Jest, use the mock described in the README.'
        );
      }
      return {};
    }

    const value = NativeLaunchArguments.getConstants().VALUE;
    // iOS sends the unparsed command line, Android sends the intent extras.
    return Array.isArray(value)
      ? parseArgv(value)
      : (value as RawLaunchArguments);
  },
  subscribe(onUpdate) {
    DeviceEventEmitter.addListener(
      UPDATE_EVENT,
      (update: LaunchArgumentsUpdate) => onUpdate(update)
    );
  },
};
