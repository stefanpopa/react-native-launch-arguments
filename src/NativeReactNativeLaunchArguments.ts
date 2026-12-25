import type { TurboModule } from 'react-native';
import { TurboModuleRegistry } from 'react-native';

export interface Spec extends TurboModule {
  readonly getConstants: () => {
    // iOS: the command line as an array of strings. Android: the intent extras.
    VALUE: Object;
  };
}

export default TurboModuleRegistry.get<Spec>('ReactNativeLaunchArguments');
