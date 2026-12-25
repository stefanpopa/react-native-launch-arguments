#!/usr/bin/env bash
# Creates an app from the official React Native template, installs the packed
# library in it and checks its types and Jest mock.
#
# Usage: create-compat-app.sh <React Native minor, e.g. 0.89> <parent directory>
# The app is created in <parent directory>/CompatApp.
set -euo pipefail

minor=$1
mkdir -p "$2"
parent=$(cd "$2" && pwd)
root=$(cd "$(dirname "$0")/../.." && pwd)
package=@adeptus_artifex/react-native-launch-arguments

# Newest patch of the minor
version=$(npm view "react-native@~$minor.0" version --json |
  node -p '[JSON.parse(require("fs").readFileSync(0, "utf8"))].flat().pop()')
echo "Testing with React Native $version"

# Packed like `npm publish` does it, to also catch files missing from the package
(cd "$root" && npm pack --pack-destination "$parent")

cd "$parent"
npx --yes @react-native-community/cli@latest init CompatApp \
  --version "$version" --pm npm --skip-git-init --install-pods false
cd CompatApp
npm install --no-audit --no-fund "$parent"/*.tgz

cp "$root/example/src/App.tsx" App.tsx
rm -rf __tests__
mkdir __tests__
cat > __tests__/launchArguments.test.ts <<EOF
import { LaunchArguments } from '$package';
import { setMockLaunchArguments } from '$package/mock';

jest.mock('$package', () => require('$package/mock'));

it('uses the mock', () => {
  setMockLaunchArguments({ env: 'staging' });
  const env: string = LaunchArguments.getString('env', 'production');
  // @ts-expect-error It can be undefined. Fails if the types can't be resolved.
  const missing: string = LaunchArguments.getString('missing');
  expect(env).toBe('staging');
  expect(missing).toBeUndefined();
});
EOF

npx tsc --noEmit
npx jest
