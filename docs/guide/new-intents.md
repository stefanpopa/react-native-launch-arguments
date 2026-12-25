# New intents on Android

Android can deliver a new intent to an app that is already running. Add a listener to receive its arguments:

```tsx
import { useEffect } from 'react';
import { LaunchArguments } from '@adeptus_artifex/react-native-launch-arguments';

useEffect(() => {
  const subscription = LaunchArguments.addListener((args) => {
    console.log('New arguments:', args);
  });
  return () => subscription.remove();
}, []);
```

- The listener gets the arguments of each new intent that has extras. An intent without extras, such as a tap on the app icon, is ignored.
- `value()` and the getters keep returning the arguments the app was launched with.
- On iOS and web, the listener is never called.

## Apps started in the background

Android can start your app without an activity, for example for a push message. There are no launch arguments then, so `value()` returns an empty object.

When the first activity opens with extras, `value()` and the getters are updated and the listeners are called. If this matters for your app, read the arguments when you need them instead of storing them in a constant.
