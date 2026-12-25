import { parseArgv } from '../parseArgv';

it.each([
  [[], {}],
  [['--flag'], { flag: true }],
  [['--flag=value'], { flag: 'value' }],
  [['-flag=value'], { flag: 'value' }],
  [['--flag='], { flag: '' }],
  [['--env', 'staging'], { env: 'staging' }],
  [['-env', 'staging'], { env: 'staging' }],
  [['--url=https://x.com?a=b&c=d=='], { url: 'https://x.com?a=b&c=d==' }],
  [['--api-url=foo'], { 'api-url': 'foo' }],
  [['--api-url', 'foo-bar'], { 'api-url': 'foo-bar' }],
  [['--offset', '-5', '--ratio', '-.5e3'], { offset: '-5', ratio: '-.5e3' }],
  [['-verbose'], { verbose: true }],
  [['-verbose', '-env', 'dev'], { verbose: true, env: 'dev' }],
  [['--a', '--b'], { a: true, b: true }],
  [['--input', '-'], { input: '-' }],
  [['--name', ''], { name: '' }],
  [['bareword'], { bareword: true }],
  [['bareword', '--debug'], { bareword: true, debug: true }],
  [['isCart', 'false', 'count', '3'], { isCart: 'false', count: '3' }],
  [['--env=dev', '--env=prod'], { env: 'prod' }],
  [['--', '--=x', '', '--a'], { a: true }],
])('parses %j', (argv, expected) => {
  expect(parseArgv(argv)).toEqual(expected);
});
