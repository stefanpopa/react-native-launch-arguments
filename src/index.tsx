import { createLaunchArguments } from './createLaunchArguments';
import { source } from './source';

export type {
  LaunchArgumentsListener,
  LaunchArgumentsSubscription,
  LaunchArgumentsType,
  LaunchArgumentValue,
} from './createLaunchArguments';
export type { RawLaunchArguments, RawLaunchArgumentValue } from './parseArgv';

export const LaunchArguments = createLaunchArguments(source);
