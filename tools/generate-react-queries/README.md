# @scaleway/generate-react-queries

Code generator that turns SDK API metadata into the `useQuery` / `useInfiniteQuery` / `useAllQuery` / `useReload` hooks exposed by [`@scaleway/sdk-react-hooks`](../../packages/sdk-react-hooks/).

It reads the `metadata.gen.ts` emitted in each `@scaleway/sdk-*` package's `dist/<version>/`, generates one hook file per method into `src/queries/<namespace>/generated/`, then rewrites `package.json` exports so consumers can import `@scaleway/sdk-react-hooks/<namespace>`.

## Usage

```bash
generate-react-queries [options]
```

Run from the consuming package (e.g. [`packages/sdk-react-hooks`](../../packages/sdk-react-hooks/)):

```bash
pnpm generate-react-queries
```

### Prerequisites

SDK packages must be built first so `dist/<version>/metadata.gen.js` exists:

```bash
pnpm build:packages
```

### Options

| Option                      | Default               | Description                                                                                                         |
| --------------------------- | --------------------- | ------------------------------------------------------------------------------------------------------------------- |
| `--dir-gen-name <dir>`      | `src/queries`         | Directory (relative to CWD) where hooks are generated.                                                              |
| `--generated-path <dir>`    | `generated`           | Subdirectory for generated hooks inside each namespace folder.                                                      |
| `--custom-path <dir>`       | `custom`              | Subdirectory for hand-written custom hooks inside each namespace folder.                                            |
| `--api-sdk-path <pkg>`      | `@scaleway/sdk-react` | Package providing the `useXxxAPI()` hooks the generated hooks call.                                                 |
| `--package-name-filter <p>` | `@scaleway/sdk-`      | Only process packages whose name starts with this prefix.                                                           |
| `--packages-path <dir>`     | _(none)_              | Scan SDK packages directly at this directory (e.g. `packages_generated/`) instead of resolving from `node_modules`. |
| `--skip-services <name>`    | _(none)_              | Repeatable. API class names to skip (matched against `service.apiClass`).                                           |
| `--skip-versions <ver>`     | _(none)_              | Repeatable. `"<package>@<version>"` skips only that version, a bare `<version>` skips it for all packages.          |

### What it generates

Per namespace (e.g. `accountv3`) in `src/queries/accountv3/generated/`:

- `use<Namespace><ApiClass><Method>Query.ts` — a `useQuery` hook backed by `@scaleway/use-dataloader`.
- `use<Namespace><ApiClass><Method>InfiniteQuery.ts` and `use...AllQuery.ts` — for list methods (the `All` variant is skipped for cursor-paginated methods by default).
- `use<Namespace><ApiClass>Reload.ts` — a sync reload hook per service.
- `index.ts` — re-exports every generated hook.

Custom hooks live in `src/queries/<namespace>/custom/`, kept untouched by regeneration.

The tool then rewrites the consuming package's `package.json` so `exports["./<namespace>"]` points at `./dist/queries/<namespace>/generated/index.js` (and `./<namespace>/custom` for custom hooks).

### Examples

```bash
# Regenerate all hooks (default package discovery via node_modules)
pnpm generate-react-queries

# Scan SDK packages straight from the repo's generated packages directory
pnpm generate-react-queries --packages-path ../../packages_generated

# Skip a service and a version
pnpm generate-react-queries --skip-services ZonedAPI --skip-versions instancev1
```

### In this repo

`packages/sdk-react-hooks` wires it into its build:

```json
"generate": "pnpm generate-react-queries && pnpm format"
```

The generated hooks call the `useXxxAPI()` hooks produced by `@scaleway/generate-react-sdk`. Any generated file is marked as such and gets erased on the next run — edit the metadata or add a custom hook instead.
