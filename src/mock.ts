import {
  createLaunchArguments,
  type LaunchArgumentsType,
  type LaunchArgumentsUpdate,
} from './createLaunchArguments';
import type { RawLaunchArguments } from './parseArgv';

let sendUpdate: (update: LaunchArgumentsUpdate) => void;
let launchArguments: LaunchArgumentsType;

/** Sets the launch arguments and removes all listeners. */
export function setMockLaunchArguments(args: RawLaunchArguments) {
  launchArguments = createLaunchArguments({
    read: () => args,
    subscribe(onUpdate) {
      sendUpdate = onUpdate;
    },
  });
}

/** Calls the listeners, as a new Android intent does. */
export function emitMockLaunchArguments(args: RawLaunchArguments) {
  sendUpdate({ args, initial: false });
}

setMockLaunchArguments({});

export const LaunchArguments: LaunchArgumentsType = {
  value: <T extends object>() => launchArguments.value<T>(),
  raw: () => launchArguments.raw(),
  getString: (key: string, defaultValue?: string): any =>
    launchArguments.getString(key, defaultValue as string),
  getNumber: (key: string, defaultValue?: number): any =>
    launchArguments.getNumber(key, defaultValue as number),
  getBoolean: (key: string, defaultValue?: boolean): any =>
    launchArguments.getBoolean(key, defaultValue as boolean),
  addListener: (listener) => launchArguments.addListener(listener),
};
