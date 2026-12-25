export type RawLaunchArgumentValue =
  | string
  | number
  | boolean
  | null
  | RawLaunchArgumentValue[];

export type RawLaunchArguments = Record<string, RawLaunchArgumentValue>;

const NEGATIVE_NUMBER = /^-(\d+\.?\d*|\.\d+)(e[+-]?\d+)?$/i;

const isOption = (arg: string) =>
  arg.length > 1 && arg.startsWith('-') && !NEGATIVE_NUMBER.test(arg);

/**
 * Parses command-line arguments, without the executable path.
 *
 * Any argument takes the one after it as its value, unless that is an option.
 * This includes arguments without dashes, since some tools (e.g. Maestro) pass
 * `key value` pairs. A negative number is a value, not an option.
 */
export function parseArgv(argv: readonly string[]): RawLaunchArguments {
  const result: RawLaunchArguments = {};

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i]!;
    const option = isOption(arg);
    const name = option ? arg.replace(/^--?/, '') : arg;
    const separator = option ? name.indexOf('=') : -1;

    if (separator !== -1) {
      const key = name.slice(0, separator);
      if (key) {
        result[key] = name.slice(separator + 1);
      }
      continue;
    }

    if (!name) {
      continue;
    }

    const next = argv[i + 1];
    if (next === undefined || isOption(next)) {
      result[name] = true;
    } else {
      result[name] = next;
      i++;
    }
  }

  return result;
}
