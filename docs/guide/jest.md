# Testing with Jest

The native module doesn't exist in Jest. Replace the library with the included mock:

```ts
import { LaunchArguments } from '@adeptus_artifex/react-native-launch-arguments';
import { setMockLaunchArguments } from '@adeptus_artifex/react-native-launch-arguments/mock';

jest.mock('@adeptus_artifex/react-native-launch-arguments', () =>
  require('@adeptus_artifex/react-native-launch-arguments/mock')
);

beforeEach(() => setMockLaunchArguments({ env: 'staging' }));

it('uses the staging environment', () => {
  expect(LaunchArguments.getString('env')).toBe('staging');
});
```

To mock it in every test, move the `jest.mock` call to a file listed in Jest's [`setupFiles`](https://jestjs.io/docs/configuration#setupfiles-array).

## `setMockLaunchArguments(args)`

Sets the launch arguments and removes all listeners. Without it, there are no arguments.

Code that reads an argument when its module loads runs before `beforeEach`. Load such a module with `require` after you set the arguments.

## `emitMockLaunchArguments(args)`

Calls the listeners, like a [new intent on Android](./new-intents):

```ts
import { emitMockLaunchArguments } from '@adeptus_artifex/react-native-launch-arguments/mock';

emitMockLaunchArguments({ env: 'production' });
```
