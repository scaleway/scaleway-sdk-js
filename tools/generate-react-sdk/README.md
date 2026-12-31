# @scaleway/generate-react-sdk

Code generator that turns SDK API metadata into the `useXxxAPI()` React hooks exposed by [`@scaleway/sdk-react`](../../packages/sdk-react/).

It discovers every `@scaleway/sdk-*` package in the current workspace, reads the `queriesMetadata` emitted in each package's `dist/<version>/`, and emits one hook file per namespace + API class plus a typed `APISdk` map.

## Usage

```bash
generate-react-sdk [options]
```

Run from the consuming package (e.g. [`packages/sdk-react`](../../packages/sdk-react/)), where the SDK packages are installed as dependencies:

```bash
pnpm generate-react-sdk --dir-gen-name src/__generated__/api --sdk-factory-path '../../contexts/SDKCacheProvider/sdkFactory'
```

### Prerequisites

SDK packages must be built first so their metadata exists in `dist/`:

```bash
pnpm build:packages
```

### Options

All options are optional.

| Option                      | Default                                   | Description                                                                                                |
| --------------------------- | ----------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| `--dir-gen-name <dir>`      | `src/__generated__`                       | Directory (relative to CWD) where generated hook files are written.                                        |
| `--sdk-factory-path <p>`    | `../contexts/SDKCacheProvider/sdkFactory` | Import path of the `createSDKFactory` helper used by generated hooks.                                      |
| `--package-name-filter <p>` | `@scaleway/sdk-`                          | Only process dependencies whose name starts with this prefix.                                              |
| `--skip-services <name>`    | _(none)_                                  | Repeatable. API class names to skip (matched against `service.apiClass`).                                  |
| `--skip-versions <ver>`     | _(none)_                                  | Repeatable. `"<package>@<version>"` skips only that version, a bare `<version>` skips it for all packages. |

### What it generates

For each `<folderName>/<apiClass>` pair, one file in `--dir-gen-name`, e.g. `src/__generated__/api/accountv3ContractAPI.ts`:

```ts
import { Accountv3 } from '@scaleway/sdk-account'
import { createSDKFactory } from '../../contexts/SDKCacheProvider/sdkFactory'

export const useAccountv3ContractAPI = createSDKFactory(Accountv3.ContractAPI, 'accountv3Contract')
```

It also rewrites `src/types.generated.ts` with an `APISdk` type mapping every generated hook to its underlying API class, then runs the repo formatter (`cd ../.. && pnpm run format`).

### In this repo

`packages/sdk-react` wires it into its build:

```json
"generate": "pnpm generate-react-sdk --dir-gen-name src/__generated__/api --sdk-factory-path '../../contexts/SDKCacheProvider/sdkFactory' && pnpm format"
```

`@scaleway/generate-react-queries` builds on this package: it consumes the same `queriesMetadata` to emit the data-loading `useQuery` hooks from [`@scaleway/sdk-react-hooks`](../../packages/sdk-react-hooks/), which call these `useXxxAPI()` hooks.
