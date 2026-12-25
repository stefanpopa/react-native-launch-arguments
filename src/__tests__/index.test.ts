import type { LaunchArgumentsType } from '../createLaunchArguments';

function load(nativeModule: object | null) {
  let loaded!: LaunchArgumentsType;
  let emit!: (event: string, payload: object) => void;
  jest.isolateModules(() => {
    const { TurboModuleRegistry, DeviceEventEmitter } = require('react-native');
    jest.spyOn(TurboModuleRegistry, 'get').mockReturnValue(nativeModule);
    emit = (event, payload) => DeviceEventEmitter.emit(event, payload);
    loaded = require('../index').LaunchArguments;
  });
  return { LaunchArguments: loaded, emit };
}

const withValue = (VALUE: object) => ({ getConstants: () => ({ VALUE }) });

afterEach(() => jest.restoreAllMocks());

it('parses the iOS command line', () => {
  const { LaunchArguments } = load(withValue(['--env', 'dev', '--debug']));
  expect(LaunchArguments.value()).toEqual({ env: 'dev', debug: true });
});

it('uses the Android extras', () => {
  const { LaunchArguments } = load(withValue({ env: 'dev', port: '3000' }));
  expect(LaunchArguments.value()).toEqual({ env: 'dev', port: 3000 });
});

it('receives Android updates', () => {
  const { LaunchArguments, emit } = load(withValue({}));
  const listener = jest.fn();
  LaunchArguments.addListener(listener);
  emit('ReactNativeLaunchArgumentsUpdate', { args: { a: '1' }, initial: true });
  expect(listener).toHaveBeenCalledWith({ a: 1 });
  expect(LaunchArguments.value()).toEqual({ a: 1 });
});

it('warns and has no arguments without the native module', () => {
  const warn = jest.spyOn(console, 'warn').mockImplementation(() => {});
  const { LaunchArguments } = load(null);
  expect(LaunchArguments.value()).toEqual({});
  expect(warn).toHaveBeenCalledTimes(1);
});

it('has no arguments on web', () => {
  const { source } = require('../source.web');
  expect(source.read()).toEqual({});
});
