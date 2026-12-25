import {
  emitMockLaunchArguments,
  LaunchArguments,
  setMockLaunchArguments,
} from '../mock';

it('returns the arguments that were set', () => {
  expect(LaunchArguments.value()).toEqual({});
  setMockLaunchArguments({ port: '3000' });
  expect(LaunchArguments.value()).toEqual({ port: 3000 });
  expect(LaunchArguments.getString('port')).toBe('3000');
  expect(LaunchArguments.getBoolean('debug', false)).toBe(false);
});

it('calls listeners', () => {
  const listener = jest.fn();
  LaunchArguments.addListener(listener);
  emitMockLaunchArguments({ a: 'b' });
  expect(listener).toHaveBeenCalledWith({ a: 'b' });
});
