import {
  createLaunchArguments,
  type LaunchArgumentsUpdate,
} from '../createLaunchArguments';
import type { RawLaunchArguments } from '../parseArgv';

function setup(args: RawLaunchArguments) {
  let send!: (update: LaunchArgumentsUpdate) => void;
  const read = jest.fn(() => args);
  const launchArguments = createLaunchArguments({
    read,
    subscribe: (onUpdate) => {
      send = onUpdate;
    },
  });
  return { launchArguments, read, send };
}

describe('value', () => {
  it.each([
    ['true', true],
    ['null', null],
    ['3000', 3000],
    ['-1.5', -1.5],
    ['{"a":[1]}', { a: [1] }],
    ['"3000"', '3000'],
    ['staging', 'staging'],
    ['', ''],
    ['1e5', '1e5'],
    ['1.0', '1.0'],
    ['007', '007'],
    ['12345678901234567890', '12345678901234567890'],
    [true, true],
    [5, 5],
    [['1'], ['1']],
  ])('converts %j to %j', (input, expected) => {
    const { launchArguments } = setup({ key: input });
    expect(launchArguments.value()).toEqual({ key: expected });
  });

  it('reads the arguments once and returns the same object', () => {
    const { launchArguments, read } = setup({ a: '1' });
    expect(read).not.toHaveBeenCalled();
    expect(launchArguments.value()).toBe(launchArguments.value());
    launchArguments.raw();
    expect(read).toHaveBeenCalledTimes(1);
  });
});

it('raw does not convert, and changing it has no effect', () => {
  const { launchArguments } = setup({ id: '123' });
  launchArguments.raw().id = 'changed';
  expect(launchArguments.raw()).toEqual({ id: '123' });
});

it('getString', () => {
  const { launchArguments } = setup({ id: '123', n: 5, b: true, z: null });
  expect(launchArguments.getString('id')).toBe('123');
  expect(launchArguments.getString('n')).toBe('5');
  expect(launchArguments.getString('b')).toBe('true');
  expect(launchArguments.getString('z', 'x')).toBe('x');
  expect(launchArguments.getString('missing')).toBeUndefined();
  expect(launchArguments.getString('toString')).toBeUndefined();
});

it('getNumber', () => {
  const { launchArguments } = setup({ a: '1e5', b: 0, c: '', d: 'x', e: true });
  expect(launchArguments.getNumber('a')).toBe(100000);
  expect(launchArguments.getNumber('b', 9)).toBe(0);
  expect(launchArguments.getNumber('c', 9)).toBe(9);
  expect(launchArguments.getNumber('d', 9)).toBe(9);
  expect(launchArguments.getNumber('e', 9)).toBe(9);
  expect(launchArguments.getNumber('missing')).toBeUndefined();
});

it('getBoolean', () => {
  const { launchArguments } = setup({ a: true, b: 'NO', c: 1, d: 'x' });
  expect(launchArguments.getBoolean('a')).toBe(true);
  expect(launchArguments.getBoolean('b', true)).toBe(false);
  expect(launchArguments.getBoolean('c')).toBe(true);
  expect(launchArguments.getBoolean('d', true)).toBe(true);
  expect(launchArguments.getBoolean('missing')).toBeUndefined();
});

describe('updates', () => {
  it('passes new arguments to listeners and keeps the launch arguments', () => {
    const { launchArguments, send } = setup({ a: '1' });
    const listener = jest.fn();
    const subscription = launchArguments.addListener(listener);

    send({ args: { a: '2' }, initial: false });
    expect(listener).toHaveBeenCalledWith({ a: 2 });
    expect(launchArguments.value()).toEqual({ a: 1 });

    subscription.remove();
    send({ args: { a: '3' }, initial: false });
    expect(listener).toHaveBeenCalledTimes(1);
  });

  it('replaces the launch arguments when they arrive late', () => {
    const { launchArguments, send } = setup({});
    expect(launchArguments.value()).toEqual({});
    send({ args: { a: '1' }, initial: true });
    expect(launchArguments.value()).toEqual({ a: 1 });
    expect(launchArguments.getString('a')).toBe('1');
  });
});
