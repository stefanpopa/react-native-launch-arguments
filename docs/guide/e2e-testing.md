# Detox and Maestro

## Detox

```js
await device.launchApp({
  newInstance: true,
  launchArgs: { env: 'staging', port: 3000, debug: true },
});
```

`newInstance: true` restarts the app, so that it gets the arguments.

## Maestro

```yaml
appId: com.yourapp
---
- launchApp:
    arguments:
      env: staging
      port: 3000
      debug: true
```

## Reading the values

Test tools can pass numbers and booleans as strings. The getters handle both, so prefer them over `value()`:

```ts
LaunchArguments.getNumber('port'); // 3000, passed as 3000 or "3000"
LaunchArguments.getBoolean('debug'); // true, passed as true or "true"
```
