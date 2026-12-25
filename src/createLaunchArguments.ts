import type { RawLaunchArguments, RawLaunchArgumentValue } from './parseArgv';

export type LaunchArgumentValue =
  | string
  | number
  | boolean
  | null
  | LaunchArgumentValue[]
  | { [key: string]: LaunchArgumentValue };

export type LaunchArgumentsListener = (
  args: Record<string, LaunchArgumentValue>
) => void;

export type LaunchArgumentsSubscription = { remove(): void };

export type LaunchArgumentsType = {
  /**
   * All launch arguments. Strings holding JSON are converted, except numbers
   * that would not survive it unchanged (e.g. `1e5` or very long IDs).
   */
  value<T extends object = Record<string, LaunchArgumentValue>>(): T;
  /** All launch arguments, without converting strings. */
  raw(): RawLaunchArguments;
  getString(key: string): string | undefined;
  getString(key: string, defaultValue: string): string;
  getNumber(key: string): number | undefined;
  getNumber(key: string, defaultValue: number): number;
  /** Accepts `true`/`false`, `1`/`0` and `yes`/`no`. */
  getBoolean(key: string): boolean | undefined;
  getBoolean(key: string, defaultValue: boolean): boolean;
  /**
   * Android only. Called with the arguments of each new intent that carries
   * extras while the app is running. `value()` keeps the launch arguments.
   *
   * Also called if the app was started in the background and its first activity
   * opens later. In that case `value()` is updated too.
   */
  addListener(listener: LaunchArgumentsListener): LaunchArgumentsSubscription;
};

export type LaunchArgumentsUpdate = {
  args: RawLaunchArguments;
  /** Whether these are the launch arguments, which were not available before. */
  initial: boolean;
};

export type LaunchArgumentsSource = {
  read(): RawLaunchArguments;
  subscribe(onUpdate: (update: LaunchArgumentsUpdate) => void): void;
};

function convertValue(value: RawLaunchArgumentValue): LaunchArgumentValue {
  if (typeof value !== 'string') {
    return value;
  }
  try {
    const converted = JSON.parse(value);
    return typeof converted === 'number' && String(converted) !== value
      ? value
      : converted;
  } catch {
    return value;
  }
}

function convert(raw: RawLaunchArguments): Record<string, LaunchArgumentValue> {
  const result: Record<string, LaunchArgumentValue> = {};
  for (const key of Object.keys(raw)) {
    result[key] = convertValue(raw[key]!);
  }
  return result;
}

function toNumber(value: unknown): number | undefined {
  if (typeof value === 'string' && value.trim() === '') {
    return undefined;
  }
  if (typeof value !== 'string' && typeof value !== 'number') {
    return undefined;
  }
  const number = Number(value);
  return Number.isFinite(number) ? number : undefined;
}

function toBoolean(value: unknown): boolean | undefined {
  switch (String(value).toLowerCase()) {
    case 'true':
    case '1':
    case 'yes':
      return true;
    case 'false':
    case '0':
    case 'no':
      return false;
    default:
      return undefined;
  }
}

export function createLaunchArguments(
  source: LaunchArgumentsSource
): LaunchArgumentsType {
  let raw: RawLaunchArguments | null = null;
  let converted: Record<string, LaunchArgumentValue> | null = null;
  const listeners = new Set<{ listener: LaunchArgumentsListener }>();

  source.subscribe(({ args, initial }) => {
    if (initial) {
      raw = args;
      converted = null;
    }
    const value = convert(args);
    for (const { listener } of [...listeners]) {
      listener(value);
    }
  });

  const getRaw = () => (raw ??= source.read());

  const get = (key: string): unknown => {
    const args = getRaw();
    return Object.prototype.hasOwnProperty.call(args, key)
      ? args[key]
      : undefined;
  };

  return {
    value<T>(): T {
      return (converted ??= convert(getRaw())) as T;
    },
    raw() {
      return { ...getRaw() };
    },
    getString(key: string, defaultValue?: string): any {
      const value = get(key);
      return value == null || typeof value === 'object'
        ? defaultValue
        : String(value);
    },
    getNumber(key: string, defaultValue?: number): any {
      return toNumber(get(key)) ?? defaultValue;
    },
    getBoolean(key: string, defaultValue?: boolean): any {
      return toBoolean(get(key)) ?? defaultValue;
    },
    addListener(listener) {
      // Wrapped so that adding the same function twice gives two subscriptions.
      const entry = { listener };
      listeners.add(entry);
      return {
        remove() {
          listeners.delete(entry);
        },
      };
    },
  };
}
