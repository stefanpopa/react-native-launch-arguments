# Security

::: warning
Launch arguments are not a trusted input.
:::

On Android, other apps can usually start your launcher activity with any extras they like. In production builds, don't let launch arguments:

- select a server
- skip authentication
- unlock features

Don't pass secrets as launch arguments either, because they can end up in logs and in your shell history.

The simplest protection is to read them only in development and test builds:

```ts
const env = __DEV__ ? LaunchArguments.getString('env', 'staging') : 'production';
```

`__DEV__` is `false` in every release build. If your end-to-end tests run against a release build, use a build-time setting that only your test build turns on.
