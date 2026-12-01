# Change Log

## 2.31.2

### Patch Changes

- Updated dependencies:
  - @scaleway/sdk-std@2.9.8

## 2.31.1

### Patch Changes

- Updated dependencies:
  - @scaleway/sdk-std@2.9.7

## 2.31.0

### Minor Changes

- chore(release): publish

- feat(k8s): allow patching security_group_id on existing pools (#2720)

- feat: update generated APIs (#3600)

- fix: export locality (#2200)

- chore: format generated files (#2652)

- chore(release): publish

- fix: unify biome config with spaces (#2684)

- feat(k8s): add pools labels, taints and startup_taints (#2761)

- chore(release): publish

- feat(k8s): add resource annotation (#3109)

- feat(k8s): filter by version in the list cluster service (#3092)

- chore(release): publish

- feat(k8s): allow page_size=0 (#3235)

- chore(release): publish

- chore(release): publish

- chore(k8s): update links k8s (#2544)

- chore(release): publish

- feat: update generated APIs (#3261)

- feat(k8s): add error message on Pool (#3124)

- feat(k8s): remove deprecated field available_container_runtimes (#3634)

- fix(bundled): remove bundled as it's buggy with deps inside pack with… (#2096)

- feat(chore): add automatic README generation for npm packages (#2541)

- feat(k8s): remove support for `sbsCsiEnabled` (#2066)

- chore(typescript): upgrade version (#2916)

- chore: add extension for nodenext (#2265)

- feat(k8s): deprecate unused route + fix documentation (#3116)

- chore: update index (#2247)

- chore(packages): add licence field, use exports field everywhere (#2147)

- chore(release): publish

- chore(release): publish

- chore(release): publish

- feat(k8s): add support for `privateNetworkId` (#3076)

- chore(release): publish

- chore: align packages_generated scaffolding with generate-packages template and oxfmt (#2999)

- fix(client): restore waitForResource to 4-parameter signature (#3517)

- chore(lint): lint tsconfigs (#2968)

- feat(sdk-react): add react sdk (#2794)

- feat(k8s): add support for `userData` (#3267)

- fix(build): output (#2842)

- fix(oxlint): enable eslint/max-params as error (#3492)

- Update generated APIs (#3745)

- feat: update generated APIs (#2881)

- chore(release): publish

- feat: update generated APIs (#3650)

- chore(deps): update dependency vite to v8.2.0 (#3205)

- feat: add support for srn (#3524)

- feat: update generated APIs (#3182)

- chore(release): realign git versions with npm (#3356)

- chore(release): publish

- feat(k8s): expose IAM application-id of control plane into cluster (#3638)

- fix: change tabs into space (#2688)

- chore(deps): update vitest monorepo to v5 (#3673)

- chore(fmt): apply biome import reordering to generated packages (#2954)

- chore(release): publish

- chore(generate-api): use metadata instead of ts-morph (#2901)

- fix(k8s): add a pattern validation for the value of a `CoreV1Taint` (#3484)

- feat(k8s): add `additional_components` field to version message (#3252)

- chore(release): publish

- feat: enable formatting for generated files (#2690)

- chore: format generated files (#2659)

- chore: reorder imports/exports in generated files (#2267)

- feat(sdk): unify tools (#2903)

- chore(k8s): remove MigratePoolsToNewImagesRequest (#2732)

- chore(k8s): deprecate replace on DeleteNode (#2791)

- chore(release): publish

- chore(release): publish

- chore(deps): update dependency prettier to v3.8.3 (#2907)

- chore(release): publish

- chore(release): publish

- chore(release): publish

- chore: new formating (#2667)

- chore(deps): update node.js to >=20.19.6 (#2604)

- feat(k8s): add template_args field to NodeMetadata (#2414)

- chore(release): publish

- chore: add cursor pagination metadata support (#2879)

- chore(release): publish

- chore(release): publish

- feat(k8s): add support for `it-mil` (#3010)

- fix: read real exports from packages instead of guessing names to fix TypeScript compilation errors (#2460)

- feat(k8s): support setting PodCidr, ServiceCidr, and ServiceDNSIP during cluster creation (#2273)

- chore(release): publish

- chore(deps): update node.js to >=20.20.2 (#2960)

- chore: apply Biome formatting to generated files (#2757)

- fix: improve config formatting and exclude sdk index (#2675)

- chore: reorganize import (#2520)

- chore(release): publish

- chore(release): publish

- feat(mongodb): add support for srn in Maintenance, Snapshot and Instance (#3655)

- chore: fix metadata.gen.ts for returnTypeNamespace (#3360)

- chore(engines): remove node engines (#3336)

- feat(k8s): add cilium_native cni for native routing mode (#2404)

- chore(release): publish

- chore(release): publish

- chore(deps): update dependency @scaleway/random-name to v5.1.2 (#2297)

- feat(k8s): enable passing a security group ID at pool creation (#2167)

- chore(deps): update pnpm to v10.33.0 (#2905)

- feat: add support for constants (#3286)

- chore(packages): upgrade deps (#3157)

- feat(k8s): add support for pool user-data in createPool (#3234)

- chore: fix formating (#2669)

- feat(generate-react-queries): rewrite generator to use metadata instead of ts-morph (#2865)

- fix(k8s): change installer_tags to repeated string with unique validation (#2231)

- feat(k8s): make `privateNetworkId` optional in `Pool` (#3082)

- feat(sdk): generated packages (#2029)

- chore(release): publish

- fix(sdk): missing git url inside package.json (#3179)

- feat: add extension .js for nodenext (#2492)

- chore(release): publish

- chore(release): publish

- feat(k8s): add k8s version release date (#2495)

- feat(k8s): add node metadata fields for provider and updater (#2226)

- chore(release): publish

- feat(k8s): revert to older behaviour for `DeleteNode` (#3153)

- chore(release): publish

- chore(deps): update node.js to >=20.19.1 (#2094)

- chore: remove post-generate updates (#3168)

- chore(release): publish

- chore(release): publish

- chore(release): publish

- feat(cli): add new cli to manage sdk monorepo (#3186)

- feat(k8s): add versions deprecation+eol dates (#2445)

- chore: sync generated files after build (#2862)

- chore(release): publish

- feat(partner): remove siren_number from CreateOrganization and Organization (#3530)

- build: migrate from vite to tsdown for library builds (#3616)

- chore(deps): remove all unused deps (#3165)

- feat(sdk): add metadata of the package (#2902)

- chore: add extension .js for nodenext in generated files (#2472)

- feat(k8s): add MigratePoolsToNewImages handler (#2139)

- chore(release): publish

- chore(release): publish

- docs(k8s): update root volume type description (#2735)

- chore(release): publish

- chore(release): publish

- chore(deps): update node.js to >=20.19.4 (#2280)

- feat(environmental_footprint): add network and load balancer categories to enums (#2677)

- chore(lint): update generated files (#2594)

- chore(release): publish

- fix: sdk client deps (#2056)

- chore(release): publish

- chore(release): publish

- chore(release): publish

- chore(release): publish

- chore(release): publish

- feat(generation): improve ts metadata (#3242)

- chore(release): publish

- chore(release): publish

- chore(k8s): remove sbs-csi migration route (#2050)

- fix(k8s): fix typo export index.gen.ts (#2474)

- chore(k8s): remove legacy endpoint + refresh autoscaler docs (#2649)

- feat: publish packages as ESM only (#2624)

### Patch Changes

- Updated dependencies:
  - @scaleway/sdk-std@2.9.6

## 2.30.0

### Minor Changes

- feat(k8s): add MigratePoolsToNewImages handler (#2139)

- feat(sdk-react): add react sdk (#2794)

- docs(k8s): update root volume type description (#2735)

- feat(k8s): make `privateNetworkId` optional in `Pool` (#3082)

- chore(deps): update dependency prettier to v3.8.3 (#2907)

- fix(bundled): remove bundled as it's buggy with deps inside pack with… (#2096)

- fix(sdk): missing git url inside package.json (#3179)

- chore(release): publish

- chore(release): publish

- feat(k8s): allow patching security_group_id on existing pools (#2720)

- feat(mongodb): add support for srn in Maintenance, Snapshot and Instance (#3655)

- chore(release): publish

- feat(k8s): add node metadata fields for provider and updater (#2226)

- chore(deps): update node.js to >=20.19.6 (#2604)

- feat(k8s): add support for pool user-data in createPool (#3234)

- chore(deps): update dependency vite to v8.2.0 (#3205)

- chore(release): publish

- chore(deps): update dependency @scaleway/random-name to v5.1.2 (#2297)

- feat(k8s): support setting PodCidr, ServiceCidr, and ServiceDNSIP during cluster creation (#2273)

- feat(k8s): filter by version in the list cluster service (#3092)

- chore(typescript): upgrade version (#2916)

- chore(release): publish

- chore: add cursor pagination metadata support (#2879)

- chore: sync generated files after build (#2862)

- chore(lint): update generated files (#2594)

- chore(release): publish

- fix(k8s): change installer_tags to repeated string with unique validation (#2231)

- chore: fix metadata.gen.ts for returnTypeNamespace (#3360)

- chore(k8s): update links k8s (#2544)

- chore(release): publish

- chore(release): publish

- fix(k8s): fix typo export index.gen.ts (#2474)

- chore(release): publish

- feat: update generated APIs (#3182)

- fix: improve config formatting and exclude sdk index (#2675)

- chore: apply Biome formatting to generated files (#2757)

- chore(release): publish

- chore: add extension .js for nodenext in generated files (#2472)

- chore(deps): update vitest monorepo to v5 (#3673)

- fix(build): output (#2842)

- chore(release): publish

- chore(k8s): remove legacy endpoint + refresh autoscaler docs (#2649)

- chore(release): publish

- feat(k8s): expose IAM application-id of control plane into cluster (#3638)

- chore(release): publish

- feat(k8s): deprecate unused route + fix documentation (#3116)

- chore: reorganize import (#2520)

- fix(client): restore waitForResource to 4-parameter signature (#3517)

- chore(fmt): apply biome import reordering to generated packages (#2954)

- chore(release): publish

- feat(k8s): add cilium_native cni for native routing mode (#2404)

- chore: fix formating (#2669)

- feat(sdk): add metadata of the package (#2902)

- feat: add support for constants (#3286)

- feat: enable formatting for generated files (#2690)

- chore(release): publish

- chore(release): publish

- feat: update generated APIs (#3650)

- chore(release): publish

- feat: update generated APIs (#3600)

- chore(deps): update node.js to >=20.19.1 (#2094)

- chore(release): publish

- chore(packages): add licence field, use exports field everywhere (#2147)

- chore: update index (#2247)

- chore(release): publish

- chore(release): publish

- chore(engines): remove node engines (#3336)

- feat(sdk): unify tools (#2903)

- fix: change tabs into space (#2688)

- chore: add extension for nodenext (#2265)

- feat(k8s): remove deprecated field available_container_runtimes (#3634)

- chore: remove post-generate updates (#3168)

- chore(generate-api): use metadata instead of ts-morph (#2901)

- chore: format generated files (#2652)

- chore: new formating (#2667)

- feat(k8s): remove support for `sbsCsiEnabled` (#2066)

- fix(k8s): add a pattern validation for the value of a `CoreV1Taint` (#3484)

- feat: add support for srn (#3524)

- chore(deps): update node.js to >=20.20.2 (#2960)

- chore(release): publish

- chore(release): publish

- chore(release): publish

- chore(release): publish

- chore(release): publish

- feat: publish packages as ESM only (#2624)

- feat(k8s): add k8s version release date (#2495)

- chore(release): publish

- chore(release): publish

- chore(release): publish

- feat(sdk): generated packages (#2029)

- chore(release): publish

- fix: sdk client deps (#2056)

- chore(release): publish

- chore(release): publish

- chore(release): publish

- feat: update generated APIs (#2881)

- feat(k8s): add pools labels, taints and startup_taints (#2761)

- chore(release): publish

- feat(k8s): add support for `it-mil` (#3010)

- chore: align packages_generated scaffolding with generate-packages template and oxfmt (#2999)

- chore(release): publish

- feat(environmental_footprint): add network and load balancer categories to enums (#2677)

- feat(k8s): revert to older behaviour for `DeleteNode` (#3153)

- chore(release): publish

- feat(k8s): add `additional_components` field to version message (#3252)

- chore(release): publish

- chore(release): publish

- chore(release): publish

- feat(k8s): add resource annotation (#3109)

- feat(k8s): add error message on Pool (#3124)

- chore(k8s): deprecate replace on DeleteNode (#2791)

- fix: export locality (#2200)

- chore(release): publish

- feat(chore): add automatic README generation for npm packages (#2541)

- chore(deps): remove all unused deps (#3165)

- chore(release): publish

- feat(generate-react-queries): rewrite generator to use metadata instead of ts-morph (#2865)

- feat(k8s): add versions deprecation+eol dates (#2445)

- chore(release): publish

- feat: add extension .js for nodenext (#2492)

- chore(lint): lint tsconfigs (#2968)

- feat(generation): improve ts metadata (#3242)

- chore(release): publish

- build: migrate from vite to tsdown for library builds (#3616)

- feat(k8s): enable passing a security group ID at pool creation (#2167)

- chore(deps): update node.js to >=20.19.4 (#2280)

- fix(oxlint): enable eslint/max-params as error (#3492)

- chore(release): publish

- chore(k8s): remove MigratePoolsToNewImagesRequest (#2732)

- fix: unify biome config with spaces (#2684)

- chore(release): realign git versions with npm (#3356)

- chore(deps): update pnpm to v10.33.0 (#2905)

- feat(cli): add new cli to manage sdk monorepo (#3186)

- chore: reorder imports/exports in generated files (#2267)

- chore: format generated files (#2659)

- chore(release): publish

- feat(k8s): allow page_size=0 (#3235)

- fix: read real exports from packages instead of guessing names to fix TypeScript compilation errors (#2460)

- feat(k8s): add support for `userData` (#3267)

- feat(partner): remove siren_number from CreateOrganization and Organization (#3530)

- chore(release): publish

- chore(release): publish

- chore(k8s): remove sbs-csi migration route (#2050)

- chore(release): publish

- feat: update generated APIs (#3261)

- feat(k8s): add template_args field to NodeMetadata (#2414)

- chore(packages): upgrade deps (#3157)

- chore(release): publish

- feat(k8s): add support for `privateNetworkId` (#3076)

## 2.29.3

### Patch Changes

- Updated dependencies:
  - @scaleway/sdk-std@2.9.5

## 2.29.2

### Patch Changes

- Updated dependencies:
  - @scaleway/sdk-std@2.9.4

## 2.29.1

### Patch Changes

- Updated dependencies:
  - @scaleway/sdk-std@2.9.3

## 2.29.0

### Minor Changes

- chore: new formating (#2667)

- chore: remove post-generate updates (#3168)

- chore(fmt): apply biome import reordering to generated packages (#2954)

- feat(k8s): remove deprecated field available_container_runtimes (#3634)

- chore: reorder imports/exports in generated files (#2267)

- chore(release): publish

- fix: sdk client deps (#2056)

- chore(k8s): deprecate replace on DeleteNode (#2791)

- feat(environmental_footprint): add network and load balancer categories to enums (#2677)

- chore: align packages_generated scaffolding with generate-packages template and oxfmt (#2999)

- build: migrate from vite to tsdown for library builds (#3616)

- chore(release): publish

- chore(release): publish

- feat(k8s): support setting PodCidr, ServiceCidr, and ServiceDNSIP during cluster creation (#2273)

- chore(release): publish

- chore(deps): update node.js to >=20.19.1 (#2094)

- feat(k8s): allow page_size=0 (#3235)

- feat(k8s): add support for `it-mil` (#3010)

- feat: publish packages as ESM only (#2624)

- chore(deps): update dependency @scaleway/random-name to v5.1.2 (#2297)

- chore: fix formating (#2669)

- feat(cli): add new cli to manage sdk monorepo (#3186)

- feat(k8s): add versions deprecation+eol dates (#2445)

- chore(deps): update node.js to >=20.20.2 (#2960)

- feat(sdk-react): add react sdk (#2794)

- feat(k8s): enable passing a security group ID at pool creation (#2167)

- chore(release): publish

- feat(k8s): add resource annotation (#3109)

- fix(build): output (#2842)

- fix(oxlint): enable eslint/max-params as error (#3492)

- fix(k8s): add a pattern validation for the value of a `CoreV1Taint` (#3484)

- chore(lint): update generated files (#2594)

- chore(engines): remove node engines (#3336)

- feat(k8s): remove support for `sbsCsiEnabled` (#2066)

- chore(k8s): remove MigratePoolsToNewImagesRequest (#2732)

- chore(release): publish

- feat: update generated APIs (#3650)

- chore(release): publish

- chore(release): publish

- feat(k8s): deprecate unused route + fix documentation (#3116)

- feat(k8s): add error message on Pool (#3124)

- feat(k8s): expose IAM application-id of control plane into cluster (#3638)

- feat(k8s): add support for `privateNetworkId` (#3076)

- fix(sdk): missing git url inside package.json (#3179)

- feat(k8s): filter by version in the list cluster service (#3092)

- feat(k8s): add template_args field to NodeMetadata (#2414)

- chore(typescript): upgrade version (#2916)

- chore(release): publish

- chore(deps): update node.js to >=20.19.4 (#2280)

- chore(release): publish

- docs(k8s): update root volume type description (#2735)

- feat: update generated APIs (#3600)

- chore(release): publish

- fix(client): restore waitForResource to 4-parameter signature (#3517)

- feat: add support for srn (#3524)

- chore(generate-api): use metadata instead of ts-morph (#2901)

- chore(packages): add licence field, use exports field everywhere (#2147)

- feat(k8s): add pools labels, taints and startup_taints (#2761)

- chore(release): publish

- fix: read real exports from packages instead of guessing names to fix TypeScript compilation errors (#2460)

- chore: format generated files (#2652)

- chore(release): publish

- chore(release): publish

- fix(k8s): change installer_tags to repeated string with unique validation (#2231)

- feat(mongodb): add support for srn in Maintenance, Snapshot and Instance (#3655)

- chore(release): publish

- chore: format generated files (#2659)

- chore(deps): update dependency vite to v8.2.0 (#3205)

- feat(generate-react-queries): rewrite generator to use metadata instead of ts-morph (#2865)

- feat(k8s): add MigratePoolsToNewImages handler (#2139)

- feat(k8s): add support for pool user-data in createPool (#3234)

- chore(release): publish

- chore(release): publish

- chore(release): publish

- chore(release): publish

- chore(release): publish

- chore(release): realign git versions with npm (#3356)

- chore: reorganize import (#2520)

- fix(bundled): remove bundled as it's buggy with deps inside pack with… (#2096)

- chore: sync generated files after build (#2862)

- feat(k8s): add node metadata fields for provider and updater (#2226)

- feat: update generated APIs (#3261)

- chore(release): publish

- feat(chore): add automatic README generation for npm packages (#2541)

- fix: change tabs into space (#2688)

- chore: fix metadata.gen.ts for returnTypeNamespace (#3360)

- feat(k8s): add `additional_components` field to version message (#3252)

- chore(release): publish

- chore(release): publish

- feat(k8s): make `privateNetworkId` optional in `Pool` (#3082)

- chore(release): publish

- chore(deps): remove all unused deps (#3165)

- chore(deps): update pnpm to v10.33.0 (#2905)

- chore: add extension for nodenext (#2265)

- feat: enable formatting for generated files (#2690)

- feat(k8s): allow patching security_group_id on existing pools (#2720)

- feat(k8s): revert to older behaviour for `DeleteNode` (#3153)

- feat(generation): improve ts metadata (#3242)

- fix: improve config formatting and exclude sdk index (#2675)

- chore(release): publish

- feat(k8s): add cilium_native cni for native routing mode (#2404)

- chore(release): publish

- chore(k8s): remove legacy endpoint + refresh autoscaler docs (#2649)

- chore(release): publish

- chore(release): publish

- feat(partner): remove siren_number from CreateOrganization and Organization (#3530)

- chore(release): publish

- fix: export locality (#2200)

- chore(deps): update dependency prettier to v3.8.3 (#2907)

- chore(release): publish

- feat(sdk): generated packages (#2029)

- chore(lint): lint tsconfigs (#2968)

- chore(packages): upgrade deps (#3157)

- feat(k8s): add k8s version release date (#2495)

- fix(k8s): fix typo export index.gen.ts (#2474)

- feat(sdk): unify tools (#2903)

- chore(release): publish

- feat: update generated APIs (#2881)

- chore(release): publish

- chore(release): publish

- chore(release): publish

- chore(release): publish

- chore(release): publish

- chore(release): publish

- feat(sdk): add metadata of the package (#2902)

- chore(release): publish

- chore(k8s): remove sbs-csi migration route (#2050)

- chore(release): publish

- chore(release): publish

- chore(release): publish

- chore(release): publish

- chore: add extension .js for nodenext in generated files (#2472)

- chore(k8s): update links k8s (#2544)

- chore: update index (#2247)

- feat(k8s): add support for `userData` (#3267)

- chore(release): publish

- feat: update generated APIs (#3182)

- chore: apply Biome formatting to generated files (#2757)

- chore: add cursor pagination metadata support (#2879)

- chore(deps): update node.js to >=20.19.6 (#2604)

- chore(release): publish

- feat: add extension .js for nodenext (#2492)

- feat: add support for constants (#3286)

- fix: unify biome config with spaces (#2684)

### Patch Changes

- Updated dependencies:
  - @scaleway/sdk-std@2.9.2

## 2.28.0

### Minor Changes

- build: migrate from vite to tsdown for library builds (#3616)

- chore(release): publish

- fix: export locality (#2200)

- chore: reorder imports/exports in generated files (#2267)

- chore(k8s): remove legacy endpoint + refresh autoscaler docs (#2649)

- chore: remove post-generate updates (#3168)

- chore(k8s): update links k8s (#2544)

- docs(k8s): update root volume type description (#2735)

- feat(k8s): add template_args field to NodeMetadata (#2414)

- fix: sdk client deps (#2056)

- feat: publish packages as ESM only (#2624)

- chore: format generated files (#2659)

- feat: add extension .js for nodenext (#2492)

- fix(k8s): fix typo export index.gen.ts (#2474)

- fix: change tabs into space (#2688)

- chore: apply Biome formatting to generated files (#2757)

- chore(release): publish

- fix(k8s): change installer_tags to repeated string with unique validation (#2231)

- chore(release): publish

- feat: add support for constants (#3286)

- chore(release): publish

- chore: update index (#2247)

- feat(k8s): enable passing a security group ID at pool creation (#2167)

- feat(environmental_footprint): add network and load balancer categories to enums (#2677)

- chore: format generated files (#2652)

- chore(release): publish

- fix(client): restore waitForResource to 4-parameter signature (#3517)

- chore(release): publish

- chore(release): publish

- chore(release): publish

- fix(oxlint): enable eslint/max-params as error (#3492)

- chore: add extension .js for nodenext in generated files (#2472)

- feat(partner): remove siren_number from CreateOrganization and Organization (#3530)

- chore(release): publish

- fix(bundled): remove bundled as it's buggy with deps inside pack with… (#2096)

- feat(k8s): add k8s version release date (#2495)

- chore(k8s): remove MigratePoolsToNewImagesRequest (#2732)

- chore(deps): remove all unused deps (#3165)

- feat(k8s): add support for pool user-data in createPool (#3234)

- chore(release): publish

- chore(lint): lint tsconfigs (#2968)

- chore(release): publish

- chore(release): publish

- chore(release): publish

- chore(release): publish

- chore(release): publish

- chore(release): publish

- chore: add cursor pagination metadata support (#2879)

- feat(k8s): support setting PodCidr, ServiceCidr, and ServiceDNSIP during cluster creation (#2273)

- chore(release): publish

- feat(k8s): revert to older behaviour for `DeleteNode` (#3153)

- chore(deps): update node.js to >=20.19.1 (#2094)

- chore(release): publish

- feat(generation): improve ts metadata (#3242)

- feat(k8s): filter by version in the list cluster service (#3092)

- chore(release): publish

- chore: reorganize import (#2520)

- feat(k8s): add MigratePoolsToNewImages handler (#2139)

- feat(k8s): add versions deprecation+eol dates (#2445)

- chore(deps): update dependency vite to v8.2.0 (#3205)

- chore(release): publish

- chore(release): publish

- chore(release): publish

- feat(k8s): make `privateNetworkId` optional in `Pool` (#3082)

- chore(release): publish

- feat(k8s): add node metadata fields for provider and updater (#2226)

- chore(release): publish

- feat(k8s): add error message on Pool (#3124)

- fix(build): output (#2842)

- feat(sdk): add metadata of the package (#2902)

- chore: fix metadata.gen.ts for returnTypeNamespace (#3360)

- chore(release): publish

- chore(release): publish

- fix: read real exports from packages instead of guessing names to fix TypeScript compilation errors (#2460)

- chore(release): publish

- fix(k8s): add a pattern validation for the value of a `CoreV1Taint` (#3484)

- chore(packages): upgrade deps (#3157)

- feat(k8s): add support for `userData` (#3267)

- chore(release): publish

- chore(packages): add licence field, use exports field everywhere (#2147)

- chore(generate-api): use metadata instead of ts-morph (#2901)

- chore(deps): update node.js to >=20.20.2 (#2960)

- chore(fmt): apply biome import reordering to generated packages (#2954)

- chore: sync generated files after build (#2862)

- feat(sdk): unify tools (#2903)

- chore(release): publish

- feat(sdk): generated packages (#2029)

- feat: update generated APIs (#2881)

- feat(cli): add new cli to manage sdk monorepo (#3186)

- feat(k8s): add support for `it-mil` (#3010)

- chore(release): publish

- chore(release): publish

- chore(release): publish

- chore(typescript): upgrade version (#2916)

- feat(k8s): allow page_size=0 (#3235)

- feat(generate-react-queries): rewrite generator to use metadata instead of ts-morph (#2865)

- feat(k8s): allow patching security_group_id on existing pools (#2720)

- chore(engines): remove node engines (#3336)

- feat: enable formatting for generated files (#2690)

- feat(k8s): remove support for `sbsCsiEnabled` (#2066)

- chore: align packages_generated scaffolding with generate-packages template and oxfmt (#2999)

- feat(k8s): add support for `privateNetworkId` (#3076)

- chore(release): publish

- chore(deps): update dependency @scaleway/random-name to v5.1.2 (#2297)

- feat(k8s): add cilium_native cni for native routing mode (#2404)

- chore(release): publish

- feat(k8s): expose IAM application-id of control plane into cluster (#3638)

- chore(lint): update generated files (#2594)

- chore(k8s): remove sbs-csi migration route (#2050)

- feat(k8s): add pools labels, taints and startup_taints (#2761)

- fix: improve config formatting and exclude sdk index (#2675)

- fix(sdk): missing git url inside package.json (#3179)

- feat: update generated APIs (#3182)

- chore(release): publish

- chore(release): publish

- chore(k8s): deprecate replace on DeleteNode (#2791)

- chore(release): publish

- feat(sdk-react): add react sdk (#2794)

- chore(release): publish

- feat(chore): add automatic README generation for npm packages (#2541)

- chore(deps): update dependency prettier to v3.8.3 (#2907)

- feat: update generated APIs (#3600)

- chore(release): publish

- chore(release): realign git versions with npm (#3356)

- chore(release): publish

- chore(deps): update node.js to >=20.19.4 (#2280)

- chore(release): publish

- feat(k8s): remove deprecated field available_container_runtimes (#3634)

- feat(k8s): add `additional_components` field to version message (#3252)

- feat(k8s): deprecate unused route + fix documentation (#3116)

- chore: new formating (#2667)

- chore: add extension for nodenext (#2265)

- chore: fix formating (#2669)

- feat(k8s): add resource annotation (#3109)

- feat: update generated APIs (#3261)

- chore(deps): update pnpm to v10.33.0 (#2905)

- chore(release): publish

- chore(deps): update node.js to >=20.19.6 (#2604)

- feat: add support for srn (#3524)

- fix: unify biome config with spaces (#2684)

- chore(release): publish

## 2.27.0

### Minor Changes

- feat(k8s): remove support for `sbsCsiEnabled` (#2066)

- chore: align packages_generated scaffolding with generate-packages template and oxfmt (#2999)

- feat(k8s): add template_args field to NodeMetadata (#2414)

- chore: add extension .js for nodenext in generated files (#2472)

- feat(sdk): generated packages (#2029)

- feat(partner): remove siren_number from CreateOrganization and Organization (#3530)

- chore(release): publish

- feat: add extension .js for nodenext (#2492)

- chore: update index (#2247)

- chore(release): publish

- chore(release): publish

- chore(release): publish

- feat(k8s): add `additional_components` field to version message (#3252)

- chore(deps): update node.js to >=20.19.6 (#2604)

- feat(k8s): add error message on Pool (#3124)

- feat(k8s): deprecate unused route + fix documentation (#3116)

- chore(release): publish

- build: migrate from vite to tsdown for library builds (#3616)

- chore(k8s): update links k8s (#2544)

- chore(release): realign git versions with npm (#3356)

- chore(lint): update generated files (#2594)

- feat(k8s): filter by version in the list cluster service (#3092)

- feat(k8s): add resource annotation (#3109)

- chore(engines): remove node engines (#3336)

- chore: add cursor pagination metadata support (#2879)

- chore: reorganize import (#2520)

- feat(k8s): enable passing a security group ID at pool creation (#2167)

- chore(deps): update dependency @scaleway/random-name to v5.1.2 (#2297)

- fix(oxlint): enable eslint/max-params as error (#3492)

- chore(fmt): apply biome import reordering to generated packages (#2954)

- chore(release): publish

- fix: improve config formatting and exclude sdk index (#2675)

- chore(release): publish

- feat(k8s): add cilium_native cni for native routing mode (#2404)

- chore(generate-api): use metadata instead of ts-morph (#2901)

- fix: export locality (#2200)

- chore(release): publish

- chore(release): publish

- chore: add extension for nodenext (#2265)

- feat(k8s): add support for `it-mil` (#3010)

- chore: remove post-generate updates (#3168)

- chore(release): publish

- chore(k8s): remove legacy endpoint + refresh autoscaler docs (#2649)

- fix: read real exports from packages instead of guessing names to fix TypeScript compilation errors (#2460)

- chore: reorder imports/exports in generated files (#2267)

- feat: update generated APIs (#3261)

- fix(k8s): change installer_tags to repeated string with unique validation (#2231)

- chore(release): publish

- chore(release): publish

- fix: change tabs into space (#2688)

- docs(k8s): update root volume type description (#2735)

- feat(k8s): add support for `privateNetworkId` (#3076)

- feat: update generated APIs (#2881)

- feat(environmental_footprint): add network and load balancer categories to enums (#2677)

- feat(k8s): allow page_size=0 (#3235)

- chore: new formating (#2667)

- feat: add support for srn (#3524)

- chore(release): publish

- chore(deps): remove all unused deps (#3165)

- feat: publish packages as ESM only (#2624)

- feat(k8s): allow patching security_group_id on existing pools (#2720)

- fix(k8s): add a pattern validation for the value of a `CoreV1Taint` (#3484)

- feat(generate-react-queries): rewrite generator to use metadata instead of ts-morph (#2865)

- chore: fix metadata.gen.ts for returnTypeNamespace (#3360)

- chore(release): publish

- chore(release): publish

- chore(deps): update node.js to >=20.19.1 (#2094)

- feat(k8s): remove deprecated field available_container_runtimes (#3634)

- chore(k8s): deprecate replace on DeleteNode (#2791)

- feat(k8s): revert to older behaviour for `DeleteNode` (#3153)

- feat(k8s): add k8s version release date (#2495)

- fix(client): restore waitForResource to 4-parameter signature (#3517)

- chore(release): publish

- feat: update generated APIs (#3600)

- chore(release): publish

- chore(deps): update dependency vite to v8.2.0 (#3205)

- feat(k8s): add support for pool user-data in createPool (#3234)

- feat(k8s): support setting PodCidr, ServiceCidr, and ServiceDNSIP during cluster creation (#2273)

- feat(generation): improve ts metadata (#3242)

- chore(release): publish

- chore(release): publish

- feat(chore): add automatic README generation for npm packages (#2541)

- chore(k8s): remove sbs-csi migration route (#2050)

- chore(release): publish

- chore(deps): update dependency prettier to v3.8.3 (#2907)

- chore(release): publish

- feat: update generated APIs (#3182)

- chore: sync generated files after build (#2862)

- fix(sdk): missing git url inside package.json (#3179)

- chore: fix formating (#2669)

- fix(bundled): remove bundled as it's buggy with deps inside pack with… (#2096)

- chore(deps): update node.js to >=20.20.2 (#2960)

- feat(sdk-react): add react sdk (#2794)

- fix: sdk client deps (#2056)

- feat(k8s): add MigratePoolsToNewImages handler (#2139)

- chore(release): publish

- feat: add support for constants (#3286)

- chore(release): publish

- chore(release): publish

- feat(k8s): add support for `userData` (#3267)

- chore(release): publish

- feat(k8s): add pools labels, taints and startup_taints (#2761)

- chore(release): publish

- chore: format generated files (#2659)

- chore(k8s): remove MigratePoolsToNewImagesRequest (#2732)

- chore(release): publish

- chore(release): publish

- chore(release): publish

- chore(deps): update node.js to >=20.19.4 (#2280)

- chore(lint): lint tsconfigs (#2968)

- chore(release): publish

- fix: unify biome config with spaces (#2684)

- chore(release): publish

- feat(sdk): add metadata of the package (#2902)

- chore(typescript): upgrade version (#2916)

- chore(packages): upgrade deps (#3157)

- fix(k8s): fix typo export index.gen.ts (#2474)

- feat(k8s): make `privateNetworkId` optional in `Pool` (#3082)

- feat: enable formatting for generated files (#2690)

- chore: apply Biome formatting to generated files (#2757)

- chore(release): publish

- chore(release): publish

- chore(release): publish

- chore(release): publish

- chore(release): publish

- chore(release): publish

- chore(release): publish

- feat(k8s): add node metadata fields for provider and updater (#2226)

- feat(cli): add new cli to manage sdk monorepo (#3186)

- chore(release): publish

- chore: format generated files (#2652)

- chore(packages): add licence field, use exports field everywhere (#2147)

- feat(k8s): add versions deprecation+eol dates (#2445)

- feat(sdk): unify tools (#2903)

- chore(release): publish

- chore(deps): update pnpm to v10.33.0 (#2905)

- chore(release): publish

- fix(build): output (#2842)

- chore(release): publish

### Patch Changes

- Updated dependencies:
  - @scaleway/sdk-std@2.9.1

## 2.26.0

### Minor Changes

- chore(deps): update dependency prettier to v3.8.3 (#2907)

- chore: remove post-generate updates (#3168)

- feat(cli): add new cli to manage sdk monorepo (#3186)

- feat(k8s): allow patching security_group_id on existing pools (#2720)

- chore(typescript): upgrade version (#2916)

- feat: add support for constants (#3286)

- feat(k8s): remove support for `sbsCsiEnabled` (#2066)

- feat: enable formatting for generated files (#2690)

- chore: fix formating (#2669)

- chore: format generated files (#2659)

- feat(k8s): deprecate unused route + fix documentation (#3116)

- feat(k8s): add resource annotation (#3109)

- chore(deps): update node.js to >=20.19.6 (#2604)

- chore: new formating (#2667)

- feat(k8s): add template_args field to NodeMetadata (#2414)

- chore(release): publish

- chore(k8s): remove MigratePoolsToNewImagesRequest (#2732)

- feat(k8s): filter by version in the list cluster service (#3092)

- feat(sdk): generated packages (#2029)

- chore(packages): upgrade deps (#3157)

- chore(release): publish

- feat(generation): improve ts metadata (#3242)

- feat(k8s): add cilium_native cni for native routing mode (#2404)

- chore: align packages_generated scaffolding with generate-packages template and oxfmt (#2999)

- feat(environmental_footprint): add network and load balancer categories to enums (#2677)

- chore(k8s): remove legacy endpoint + refresh autoscaler docs (#2649)

- chore(release): publish

- chore(release): publish

- chore(release): publish

- chore(release): publish

- chore(deps): update dependency vite to v8.2.0 (#3205)

- chore(release): publish

- fix: improve config formatting and exclude sdk index (#2675)

- fix: change tabs into space (#2688)

- chore: add cursor pagination metadata support (#2879)

- feat(k8s): add MigratePoolsToNewImages handler (#2139)

- chore(release): publish

- chore(k8s): update links k8s (#2544)

- chore(fmt): apply biome import reordering to generated packages (#2954)

- chore(release): publish

- chore(release): publish

- feat(sdk): unify tools (#2903)

- chore(release): publish

- chore(lint): update generated files (#2594)

- chore: apply Biome formatting to generated files (#2757)

- feat(k8s): add error message on Pool (#3124)

- chore(release): publish

- chore(generate-api): use metadata instead of ts-morph (#2901)

- chore(release): publish

- fix: read real exports from packages instead of guessing names to fix TypeScript compilation errors (#2460)

- chore: reorder imports/exports in generated files (#2267)

- feat(k8s): add support for pool user-data in createPool (#3234)

- fix: unify biome config with spaces (#2684)

- chore(release): publish

- chore(release): publish

- chore(release): publish

- feat: add extension .js for nodenext (#2492)

- chore(release): publish

- chore(lint): lint tsconfigs (#2968)

- feat: add support for srn (#3524)

- chore(release): publish

- fix(build): output (#2842)

- fix(sdk): missing git url inside package.json (#3179)

- feat(k8s): add `additional_components` field to version message (#3252)

- feat(k8s): add node metadata fields for provider and updater (#2226)

- chore(release): publish

- chore(release): publish

- chore(k8s): deprecate replace on DeleteNode (#2791)

- feat(generate-react-queries): rewrite generator to use metadata instead of ts-morph (#2865)

- chore(release): publish

- feat(k8s): allow page_size=0 (#3235)

- feat(k8s): add support for `userData` (#3267)

- fix(k8s): change installer_tags to repeated string with unique validation (#2231)

- feat(k8s): add versions deprecation+eol dates (#2445)

- chore(release): publish

- chore(release): publish

- chore(packages): add licence field, use exports field everywhere (#2147)

- feat(k8s): make `privateNetworkId` optional in `Pool` (#3082)

- chore(release): publish

- feat(k8s): add support for `privateNetworkId` (#3076)

- chore(release): publish

- chore: fix metadata.gen.ts for returnTypeNamespace (#3360)

- chore(deps): update node.js to >=20.19.1 (#2094)

- fix(k8s): add a pattern validation for the value of a `CoreV1Taint` (#3484)

- feat(k8s): revert to older behaviour for `DeleteNode` (#3153)

- feat(k8s): support setting PodCidr, ServiceCidr, and ServiceDNSIP during cluster creation (#2273)

- feat(k8s): add pools labels, taints and startup_taints (#2761)

- chore: sync generated files after build (#2862)

- docs(k8s): update root volume type description (#2735)

- chore(release): publish

- chore(release): publish

- fix(bundled): remove bundled as it's buggy with deps inside pack with… (#2096)

- chore: format generated files (#2652)

- chore(release): publish

- feat: update generated APIs (#2881)

- fix: export locality (#2200)

- chore(release): publish

- chore(release): publish

- chore(release): publish

- chore(engines): remove node engines (#3336)

- feat(k8s): add k8s version release date (#2495)

- fix(oxlint): enable eslint/max-params as error (#3492)

- chore(deps): update pnpm to v10.33.0 (#2905)

- chore: update index (#2247)

- feat(k8s): add support for `it-mil` (#3010)

- chore: reorganize import (#2520)

- chore: add extension .js for nodenext in generated files (#2472)

- chore(deps): remove all unused deps (#3165)

- feat(partner): remove siren_number from CreateOrganization and Organization (#3530)

- chore(release): publish

- feat: publish packages as ESM only (#2624)

- chore(release): realign git versions with npm (#3356)

- feat(sdk): add metadata of the package (#2902)

- feat(sdk-react): add react sdk (#2794)

- chore(release): publish

- feat: update generated APIs (#3600)

- feat(k8s): enable passing a security group ID at pool creation (#2167)

- chore(deps): update node.js to >=20.19.4 (#2280)

- chore(release): publish

- chore(deps): update dependency @scaleway/random-name to v5.1.2 (#2297)

- chore(release): publish

- chore(deps): update node.js to >=20.20.2 (#2960)

- fix(k8s): fix typo export index.gen.ts (#2474)

- chore: add extension for nodenext (#2265)

- feat(chore): add automatic README generation for npm packages (#2541)

- feat: update generated APIs (#3182)

- feat: update generated APIs (#3261)

- chore(release): publish

- chore(release): publish

- chore(k8s): remove sbs-csi migration route (#2050)

- chore(release): publish

- fix(client): restore waitForResource to 4-parameter signature (#3517)

- chore(release): publish

- chore(release): publish

- fix: sdk client deps (#2056)

- chore(release): publish

### Patch Changes

- Updated dependencies:
  - @scaleway/sdk-std@2.9.0

## 2.25.0

### Minor Changes

- chore(engines): remove node engines (#3336)

- chore(release): publish

- fix: improve config formatting and exclude sdk index (#2675)

- feat(generation): improve ts metadata (#3242)

- chore(deps): update pnpm to v10.33.0 (#2905)

- feat: update generated APIs (#2881)

- chore(release): publish

- fix(k8s): add a pattern validation for the value of a `CoreV1Taint` (#3484)

- feat(k8s): add support for `userData` (#3267)

- chore(release): publish

- chore(release): publish

- feat(k8s): add support for `it-mil` (#3010)

- chore(release): publish

- chore(release): publish

- chore(packages): upgrade deps (#3157)

- feat(k8s): add template_args field to NodeMetadata (#2414)

- chore(k8s): deprecate replace on DeleteNode (#2791)

- feat(k8s): add pools labels, taints and startup_taints (#2761)

- chore(deps): update dependency vite to v8.2.0 (#3205)

- chore: add cursor pagination metadata support (#2879)

- chore(release): publish

- chore(deps): update node.js to >=20.19.1 (#2094)

- chore(release): publish

- feat(k8s): remove support for `sbsCsiEnabled` (#2066)

- chore(release): publish

- chore: format generated files (#2652)

- feat(k8s): add resource annotation (#3109)

- chore: apply Biome formatting to generated files (#2757)

- chore(lint): update generated files (#2594)

- chore: align packages_generated scaffolding with generate-packages template and oxfmt (#2999)

- chore(release): publish

- fix(bundled): remove bundled as it's buggy with deps inside pack with… (#2096)

- chore: format generated files (#2659)

- chore(release): publish

- chore(k8s): remove sbs-csi migration route (#2050)

- fix(build): output (#2842)

- chore(release): publish

- feat(k8s): add versions deprecation+eol dates (#2445)

- fix: read real exports from packages instead of guessing names to fix TypeScript compilation errors (#2460)

- chore(release): publish

- feat(environmental_footprint): add network and load balancer categories to enums (#2677)

- feat: publish packages as ESM only (#2624)

- fix(k8s): fix typo export index.gen.ts (#2474)

- chore: reorder imports/exports in generated files (#2267)

- chore(release): publish

- feat(k8s): add cilium_native cni for native routing mode (#2404)

- feat(k8s): add support for pool user-data in createPool (#3234)

- feat(k8s): add node metadata fields for provider and updater (#2226)

- fix(client): restore waitForResource to 4-parameter signature (#3517)

- docs(k8s): update root volume type description (#2735)

- chore(release): publish

- feat(k8s): allow page_size=0 (#3235)

- feat(k8s): add `additional_components` field to version message (#3252)

- feat(cli): add new cli to manage sdk monorepo (#3186)

- chore(deps): update node.js to >=20.19.4 (#2280)

- chore: fix formating (#2669)

- feat(k8s): enable passing a security group ID at pool creation (#2167)

- chore: update index (#2247)

- chore(deps): update dependency prettier to v3.8.3 (#2907)

- chore(deps): update node.js to >=20.20.2 (#2960)

- chore(deps): remove all unused deps (#3165)

- chore(fmt): apply biome import reordering to generated packages (#2954)

- feat(sdk): add metadata of the package (#2902)

- chore(deps): update node.js to >=20.19.6 (#2604)

- chore: sync generated files after build (#2862)

- feat(k8s): add k8s version release date (#2495)

- chore(k8s): remove legacy endpoint + refresh autoscaler docs (#2649)

- chore(release): publish

- chore(release): publish

- feat(k8s): allow patching security_group_id on existing pools (#2720)

- chore(deps): update dependency @scaleway/random-name to v5.1.2 (#2297)

- chore(release): publish

- feat(k8s): filter by version in the list cluster service (#3092)

- chore(release): publish

- feat(k8s): support setting PodCidr, ServiceCidr, and ServiceDNSIP during cluster creation (#2273)

- fix: sdk client deps (#2056)

- feat(chore): add automatic README generation for npm packages (#2541)

- chore: remove post-generate updates (#3168)

- chore(k8s): update links k8s (#2544)

- fix: change tabs into space (#2688)

- feat(k8s): deprecate unused route + fix documentation (#3116)

- chore(release): publish

- chore(release): publish

- chore(release): publish

- chore(release): publish

- chore(release): publish

- feat(sdk): generated packages (#2029)

- chore(release): publish

- feat: update generated APIs (#3261)

- fix: export locality (#2200)

- chore(release): publish

- chore(release): publish

- feat(k8s): add MigratePoolsToNewImages handler (#2139)

- feat(k8s): add support for `privateNetworkId` (#3076)

- chore(release): publish

- chore(release): publish

- feat: enable formatting for generated files (#2690)

- fix(oxlint): enable eslint/max-params as error (#3492)

- fix(k8s): change installer_tags to repeated string with unique validation (#2231)

- feat: add extension .js for nodenext (#2492)

- chore(lint): lint tsconfigs (#2968)

- feat: add support for srn (#3524)

- chore(k8s): remove MigratePoolsToNewImagesRequest (#2732)

- chore(release): publish

- chore: add extension .js for nodenext in generated files (#2472)

- chore: new formating (#2667)

- chore(release): publish

- chore: reorganize import (#2520)

- feat: add support for constants (#3286)

- chore(release): publish

- chore(typescript): upgrade version (#2916)

- feat(k8s): make `privateNetworkId` optional in `Pool` (#3082)

- chore(release): publish

- chore(release): publish

- feat(generate-react-queries): rewrite generator to use metadata instead of ts-morph (#2865)

- feat(k8s): revert to older behaviour for `DeleteNode` (#3153)

- feat: update generated APIs (#3182)

- chore(release): publish

- chore(release): publish

- chore: fix metadata.gen.ts for returnTypeNamespace (#3360)

- feat(partner): remove siren_number from CreateOrganization and Organization (#3530)

- chore(release): publish

- chore(release): realign git versions with npm (#3356)

- chore(generate-api): use metadata instead of ts-morph (#2901)

- chore(packages): add licence field, use exports field everywhere (#2147)

- feat(sdk): unify tools (#2903)

- chore(release): publish

- fix: unify biome config with spaces (#2684)

- chore: add extension for nodenext (#2265)

- fix(sdk): missing git url inside package.json (#3179)

- chore(release): publish

- feat(sdk-react): add react sdk (#2794)

- feat(k8s): add error message on Pool (#3124)

- chore(release): publish

### Patch Changes

- Updated dependencies:
  - @scaleway/sdk-std@2.8.3

## 2.24.1

### Patch Changes

- Updated dependencies:
  - @scaleway/sdk-std@2.8.2

## 2.24.0

### Minor Changes

- feat(partner): remove siren_number from CreateOrganization and Organization (#3530)

- fix(client): restore waitForResource to 4-parameter signature (#3517)

- feat: add support for srn (#3524)

- fix(oxlint): enable eslint/max-params as error (#3492)

- fix(k8s): add a pattern validation for the value of a  (#3484)

### Patch Changes

- Updated dependencies:
  - @scaleway/sdk-std@2.8.1

## 2.23.0

### Minor Changes

- chore(release): realign git versions with npm (#3356)

- chore(engines): remove node engines (#3336)

- chore: fix metadata.gen.ts for returnTypeNamespace (#3360)

### Patch Changes

- Updated dependencies:
  - @scaleway/sdk-std@2.8.0

## 2.22.1

### Patch Changes

- Updated dependencies


## 2.22.0

### Minor Changes

- feat: add support for constants (#3286)

- feat(k8s): add support for  (#3267)

### Patch Changes

- Updated dependencies:
  - @scaleway/sdk-std@2.7.0

## 2.21.0

### Minor Changes

- feat(k8s): add  field to version message (#3252)

- feat: update generated APIs (#3261)

## 2.20.0

### Minor Changes

- feat(k8s): allow page_size=0 (#3235)

- feat(generation): improve ts metadata (#3242)

## 2.19.0

### Minor Changes

- feat(k8s): add support for pool user-data in createPool (#3234)

## 2.18.0

### Minor Changes

- chore(deps): update dependency vite to v8.2.0 (#3205)

### Patch Changes

- Updated dependencies:
  - @scaleway/sdk-std@2.6.0

## 2.17.0

### Minor Changes

- fix(sdk): missing git url inside package.json (#3179)

- feat: update generated APIs (#3182)

- feat(cli): add new cli to manage sdk monorepo (#3186)

### Patch Changes

- Updated dependencies:
  - @scaleway/sdk-std@2.5.0

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

# 2.16.0 (2026-07-27)


### Features

* **k8s:** revert to older behaviour for `DeleteNode` ([#3153](https://github.com/scaleway/scaleway-sdk-js/issues/3153)) ([18a83da](https://github.com/scaleway/scaleway-sdk-js/commit/18a83dac5584d72de78339310e059f378bdb597e))





# [2.15.0](https://github.com/scaleway/scaleway-sdk-js/compare/@scaleway/sdk-k8s@2.14.0...@scaleway/sdk-k8s@2.15.0) (2026-07-13)


### Features

* **k8s:** add error message on Pool ([#3124](https://github.com/scaleway/scaleway-sdk-js/issues/3124)) ([31faf0e](https://github.com/scaleway/scaleway-sdk-js/commit/31faf0eb0443a18b84f3e1c7b1763a51bae9fd49))
* **k8s:** deprecate unused route + fix documentation ([#3116](https://github.com/scaleway/scaleway-sdk-js/issues/3116)) ([51d111f](https://github.com/scaleway/scaleway-sdk-js/commit/51d111fb7c3f7b325dfcf53b6ea7702ab30b5c1a))





# [2.14.0](https://github.com/scaleway/scaleway-sdk-js/compare/@scaleway/sdk-k8s@2.13.0...@scaleway/sdk-k8s@2.14.0) (2026-07-06)


### Features

* **k8s:** add resource annotation ([#3109](https://github.com/scaleway/scaleway-sdk-js/issues/3109)) ([263354a](https://github.com/scaleway/scaleway-sdk-js/commit/263354a5748a68ee344adc587cd3606ec3126d7d))





# [2.13.0](https://github.com/scaleway/scaleway-sdk-js/compare/@scaleway/sdk-k8s@2.12.0...@scaleway/sdk-k8s@2.13.0) (2026-06-29)


### Features

* **k8s:** filter by version in the list cluster service ([#3092](https://github.com/scaleway/scaleway-sdk-js/issues/3092)) ([5810577](https://github.com/scaleway/scaleway-sdk-js/commit/581057705d25387f11186156a1fb60dded793990))





# 2.12.0 (2026-06-22)


### Features

* **k8s:** add support for `privateNetworkId` ([#3076](https://github.com/scaleway/scaleway-sdk-js/issues/3076)) ([c35edbf](https://github.com/scaleway/scaleway-sdk-js/commit/c35edbf36c2e74054f563ed3ce0f993145485a65))
* **k8s:** make `privateNetworkId` optional in `Pool` ([#3082](https://github.com/scaleway/scaleway-sdk-js/issues/3082)) ([68fdc9c](https://github.com/scaleway/scaleway-sdk-js/commit/68fdc9c4b207fca02d9fc4613675398c2ca2b6d8))





# 2.11.0 (2026-06-08)


### Features

* **k8s:** add support for `it-mil` ([#3010](https://github.com/scaleway/scaleway-sdk-js/issues/3010)) ([1114e99](https://github.com/scaleway/scaleway-sdk-js/commit/1114e99bf5fffff9db9dc14d6d4b2fa535c1bb62))





## [2.10.2](https://github.com/scaleway/scaleway-sdk-js/compare/@scaleway/sdk-k8s@2.10.1...@scaleway/sdk-k8s@2.10.2) (2026-06-02)

**Note:** Version bump only for package @scaleway/sdk-k8s





## 2.10.1 (2026-04-18)

**Note:** Version bump only for package @scaleway/sdk-k8s

# [2.10.0](https://github.com/scaleway/scaleway-sdk-js/compare/@scaleway/sdk-k8s@2.9.0...@scaleway/sdk-k8s@2.10.0) (2026-04-17)

### Features

- **sdk:** unify tools ([#2903](https://github.com/scaleway/scaleway-sdk-js/issues/2903)) ([e0b99e4](https://github.com/scaleway/scaleway-sdk-js/commit/e0b99e47da92c514e06aef2a6c739b9653c9ba45))

# 2.9.0 (2026-04-17)

### Features

- **sdk:** add metadata of the package ([#2902](https://github.com/scaleway/scaleway-sdk-js/issues/2902)) ([e44f293](https://github.com/scaleway/scaleway-sdk-js/commit/e44f293cc1ba24625cc313b7d612ca1200b8b40f))

# [2.8.0](https://github.com/scaleway/scaleway-sdk-js/compare/@scaleway/sdk-k8s@2.7.0...@scaleway/sdk-k8s@2.8.0) (2026-04-07)

### Features

- **generate-react-queries:** rewrite generator to use metadata instead of ts-morph ([#2865](https://github.com/scaleway/scaleway-sdk-js/issues/2865)) ([6b383fa](https://github.com/scaleway/scaleway-sdk-js/commit/6b383fa17c91fb4ef16b30b6b41dcb8f806ef6a0))

# [2.7.0](https://github.com/scaleway/scaleway-sdk-js/compare/@scaleway/sdk-k8s@2.6.2...@scaleway/sdk-k8s@2.7.0) (2026-04-02)

### Features

- update generated APIs ([#2881](https://github.com/scaleway/scaleway-sdk-js/issues/2881)) ([79e7ad8](https://github.com/scaleway/scaleway-sdk-js/commit/79e7ad88355e2d8073764b2459749f3888493302))

## 2.6.2 (2026-03-27)

### Bug Fixes

- **build:** output ([#2842](https://github.com/scaleway/scaleway-sdk-js/issues/2842)) ([4cc01dd](https://github.com/scaleway/scaleway-sdk-js/commit/4cc01dd01c88c29f6c46afd4fc22eeb0ae392b9d))

## [2.6.1](https://github.com/scaleway/scaleway-sdk-js/compare/@scaleway/sdk-k8s@2.6.0...@scaleway/sdk-k8s@2.6.1) (2026-03-05)

**Note:** Version bump only for package @scaleway/sdk-k8s

# 2.6.0 (2026-03-05)

### Features

- **sdk-react:** add react sdk ([#2794](https://github.com/scaleway/scaleway-sdk-js/issues/2794)) ([7dfbf6b](https://github.com/scaleway/scaleway-sdk-js/commit/7dfbf6b4d4eae5f95cd05ff7433e30c522619475))

# [2.5.0](https://github.com/scaleway/scaleway-sdk-js/compare/@scaleway/sdk-k8s@2.4.0...@scaleway/sdk-k8s@2.5.0) (2026-02-23)

### Features

- **k8s:** add pools labels, taints and startup_taints ([#2761](https://github.com/scaleway/scaleway-sdk-js/issues/2761)) ([b844d5c](https://github.com/scaleway/scaleway-sdk-js/commit/b844d5c5fcbbfeea224aa4376d86e165b1685637))

# 2.4.0 (2026-02-16)

### Features

- **k8s:** allow patching security_group_id on existing pools ([#2720](https://github.com/scaleway/scaleway-sdk-js/issues/2720)) ([45a1479](https://github.com/scaleway/scaleway-sdk-js/commit/45a147926eb27179ed1ff5fbd58bae0273c3fa67))

# [2.3.0](https://github.com/scaleway/scaleway-sdk-js/compare/@scaleway/sdk-k8s@2.2.0...@scaleway/sdk-k8s@2.3.0) (2025-12-22)

### Features

- enable formatting for generated files ([#2690](https://github.com/scaleway/scaleway-sdk-js/issues/2690)) ([22bd858](https://github.com/scaleway/scaleway-sdk-js/commit/22bd8586604b732deb22c135e88690c2026b5a3d))

# [2.2.0](https://github.com/scaleway/scaleway-sdk-js/compare/@scaleway/sdk-k8s@2.1.0...@scaleway/sdk-k8s@2.2.0) (2025-12-22)

### Bug Fixes

- change tabs into space ([#2688](https://github.com/scaleway/scaleway-sdk-js/issues/2688)) ([4bc7722](https://github.com/scaleway/scaleway-sdk-js/commit/4bc77229bef6d9942316fe9574f698a3684c2e41))
- unify biome config with spaces ([#2684](https://github.com/scaleway/scaleway-sdk-js/issues/2684)) ([c68e8f2](https://github.com/scaleway/scaleway-sdk-js/commit/c68e8f22263f92866c26220ae43100710680b8a9))

### Features

- **environmental_footprint:** add network and load balancer categories to enums ([#2677](https://github.com/scaleway/scaleway-sdk-js/issues/2677)) ([3ade6a9](https://github.com/scaleway/scaleway-sdk-js/commit/3ade6a906154b7feae6fc4456f1ed6ab0134fb5f))

# 2.1.0 (2025-12-19)

### Bug Fixes

- improve config formatting and exclude sdk index ([#2675](https://github.com/scaleway/scaleway-sdk-js/issues/2675)) ([366c334](https://github.com/scaleway/scaleway-sdk-js/commit/366c334ad282325ec22bce95f6d90d8130081f1f))
- **k8s:** change installer_tags to repeated string with unique validation ([#2231](https://github.com/scaleway/scaleway-sdk-js/issues/2231)) ([d2955f2](https://github.com/scaleway/scaleway-sdk-js/commit/d2955f211efd951f1664a8af30cf73ed7251200c))
- **k8s:** fix typo export index.gen.ts ([#2474](https://github.com/scaleway/scaleway-sdk-js/issues/2474)) ([5716934](https://github.com/scaleway/scaleway-sdk-js/commit/5716934decae46c94b370a19d98e1add9bd6d5c4))
- read real exports from packages instead of guessing names to fix TypeScript compilation errors ([#2460](https://github.com/scaleway/scaleway-sdk-js/issues/2460)) ([c8c424e](https://github.com/scaleway/scaleway-sdk-js/commit/c8c424e09d3a365a2592f25abdc0a8d6d86e0f0b))

### Features

- add extension .js for nodenext ([#2492](https://github.com/scaleway/scaleway-sdk-js/issues/2492)) ([592c46d](https://github.com/scaleway/scaleway-sdk-js/commit/592c46df916c5b8b35f26c13b626eee797970f5d))
- **chore:** add automatic README generation for npm packages ([#2541](https://github.com/scaleway/scaleway-sdk-js/issues/2541)) ([7e8f769](https://github.com/scaleway/scaleway-sdk-js/commit/7e8f769eb14972abb26d6e207844f4a8653e7e90))
- **k8s:** add cilium_native cni for native routing mode ([#2404](https://github.com/scaleway/scaleway-sdk-js/issues/2404)) ([63cd890](https://github.com/scaleway/scaleway-sdk-js/commit/63cd8906723b260c417810631bc9526384292430))
- **k8s:** add k8s version release date ([#2495](https://github.com/scaleway/scaleway-sdk-js/issues/2495)) ([a077177](https://github.com/scaleway/scaleway-sdk-js/commit/a077177a6d40df0486f02f521a55885a3fb3dd32))
- **k8s:** add node metadata fields for provider and updater ([#2226](https://github.com/scaleway/scaleway-sdk-js/issues/2226)) ([6292c4a](https://github.com/scaleway/scaleway-sdk-js/commit/6292c4a90c71fbacbe0719280e858e726330a220))
- **k8s:** add template_args field to NodeMetadata ([#2414](https://github.com/scaleway/scaleway-sdk-js/issues/2414)) ([d1e745a](https://github.com/scaleway/scaleway-sdk-js/commit/d1e745a8760cdd95de614b1895f23e5d3e46c91b))
- **k8s:** add versions deprecation+eol dates ([#2445](https://github.com/scaleway/scaleway-sdk-js/issues/2445)) ([3b6457d](https://github.com/scaleway/scaleway-sdk-js/commit/3b6457d0b5976d73f71c42cf48c8be1430249fed))
- **k8s:** support setting PodCidr, ServiceCidr, and ServiceDNSIP during cluster creation ([#2273](https://github.com/scaleway/scaleway-sdk-js/issues/2273)) ([4bc32ae](https://github.com/scaleway/scaleway-sdk-js/commit/4bc32ae469b35281ea9196f8984d5b6a716c3b1c))
- publish packages as ESM only ([#2624](https://github.com/scaleway/scaleway-sdk-js/issues/2624)) ([8ab940d](https://github.com/scaleway/scaleway-sdk-js/commit/8ab940deadfbc8fc0d540148c51868dae63a74af))

# 1.8.0 (2025-10-29)

### Bug Fixes

- **k8s:** change installer_tags to repeated string with unique validation ([#2231](https://github.com/scaleway/scaleway-sdk-js/issues/2231)) ([d2955f2](https://github.com/scaleway/scaleway-sdk-js/commit/d2955f211efd951f1664a8af30cf73ed7251200c))
- **k8s:** fix typo export index.gen.ts ([#2474](https://github.com/scaleway/scaleway-sdk-js/issues/2474)) ([5716934](https://github.com/scaleway/scaleway-sdk-js/commit/5716934decae46c94b370a19d98e1add9bd6d5c4))
- read real exports from packages instead of guessing names to fix TypeScript compilation errors ([#2460](https://github.com/scaleway/scaleway-sdk-js/issues/2460)) ([c8c424e](https://github.com/scaleway/scaleway-sdk-js/commit/c8c424e09d3a365a2592f25abdc0a8d6d86e0f0b))

### Features

- add extension .js for nodenext ([#2492](https://github.com/scaleway/scaleway-sdk-js/issues/2492)) ([592c46d](https://github.com/scaleway/scaleway-sdk-js/commit/592c46df916c5b8b35f26c13b626eee797970f5d))
- **k8s:** add cilium_native cni for native routing mode ([#2404](https://github.com/scaleway/scaleway-sdk-js/issues/2404)) ([63cd890](https://github.com/scaleway/scaleway-sdk-js/commit/63cd8906723b260c417810631bc9526384292430))
- **k8s:** add k8s version release date ([#2495](https://github.com/scaleway/scaleway-sdk-js/issues/2495)) ([a077177](https://github.com/scaleway/scaleway-sdk-js/commit/a077177a6d40df0486f02f521a55885a3fb3dd32))
- **k8s:** add node metadata fields for provider and updater ([#2226](https://github.com/scaleway/scaleway-sdk-js/issues/2226)) ([6292c4a](https://github.com/scaleway/scaleway-sdk-js/commit/6292c4a90c71fbacbe0719280e858e726330a220))
- **k8s:** add template_args field to NodeMetadata ([#2414](https://github.com/scaleway/scaleway-sdk-js/issues/2414)) ([d1e745a](https://github.com/scaleway/scaleway-sdk-js/commit/d1e745a8760cdd95de614b1895f23e5d3e46c91b))
- **k8s:** add versions deprecation+eol dates ([#2445](https://github.com/scaleway/scaleway-sdk-js/issues/2445)) ([3b6457d](https://github.com/scaleway/scaleway-sdk-js/commit/3b6457d0b5976d73f71c42cf48c8be1430249fed))
- **k8s:** support setting PodCidr, ServiceCidr, and ServiceDNSIP during cluster creation ([#2273](https://github.com/scaleway/scaleway-sdk-js/issues/2273)) ([4bc32ae](https://github.com/scaleway/scaleway-sdk-js/commit/4bc32ae469b35281ea9196f8984d5b6a716c3b1c))

# 1.7.0 (2025-10-22)

### Bug Fixes

- **k8s:** change installer_tags to repeated string with unique validation ([#2231](https://github.com/scaleway/scaleway-sdk-js/issues/2231)) ([d2955f2](https://github.com/scaleway/scaleway-sdk-js/commit/d2955f211efd951f1664a8af30cf73ed7251200c))
- **k8s:** fix typo export index.gen.ts ([#2474](https://github.com/scaleway/scaleway-sdk-js/issues/2474)) ([5716934](https://github.com/scaleway/scaleway-sdk-js/commit/5716934decae46c94b370a19d98e1add9bd6d5c4))
- read real exports from packages instead of guessing names to fix TypeScript compilation errors ([#2460](https://github.com/scaleway/scaleway-sdk-js/issues/2460)) ([c8c424e](https://github.com/scaleway/scaleway-sdk-js/commit/c8c424e09d3a365a2592f25abdc0a8d6d86e0f0b))

### Features

- add extension .js for nodenext ([#2492](https://github.com/scaleway/scaleway-sdk-js/issues/2492)) ([592c46d](https://github.com/scaleway/scaleway-sdk-js/commit/592c46df916c5b8b35f26c13b626eee797970f5d))
- **k8s:** add cilium_native cni for native routing mode ([#2404](https://github.com/scaleway/scaleway-sdk-js/issues/2404)) ([63cd890](https://github.com/scaleway/scaleway-sdk-js/commit/63cd8906723b260c417810631bc9526384292430))
- **k8s:** add k8s version release date ([#2495](https://github.com/scaleway/scaleway-sdk-js/issues/2495)) ([a077177](https://github.com/scaleway/scaleway-sdk-js/commit/a077177a6d40df0486f02f521a55885a3fb3dd32))
- **k8s:** add node metadata fields for provider and updater ([#2226](https://github.com/scaleway/scaleway-sdk-js/issues/2226)) ([6292c4a](https://github.com/scaleway/scaleway-sdk-js/commit/6292c4a90c71fbacbe0719280e858e726330a220))
- **k8s:** add template_args field to NodeMetadata ([#2414](https://github.com/scaleway/scaleway-sdk-js/issues/2414)) ([d1e745a](https://github.com/scaleway/scaleway-sdk-js/commit/d1e745a8760cdd95de614b1895f23e5d3e46c91b))
- **k8s:** add versions deprecation+eol dates ([#2445](https://github.com/scaleway/scaleway-sdk-js/issues/2445)) ([3b6457d](https://github.com/scaleway/scaleway-sdk-js/commit/3b6457d0b5976d73f71c42cf48c8be1430249fed))
- **k8s:** support setting PodCidr, ServiceCidr, and ServiceDNSIP during cluster creation ([#2273](https://github.com/scaleway/scaleway-sdk-js/issues/2273)) ([4bc32ae](https://github.com/scaleway/scaleway-sdk-js/commit/4bc32ae469b35281ea9196f8984d5b6a716c3b1c))

# 1.6.0 (2025-09-10)

### Bug Fixes

- **k8s:** change installer_tags to repeated string with unique validation ([#2231](https://github.com/scaleway/scaleway-sdk-js/issues/2231)) ([d2955f2](https://github.com/scaleway/scaleway-sdk-js/commit/d2955f211efd951f1664a8af30cf73ed7251200c))

### Features

- **k8s:** add node metadata fields for provider and updater ([#2226](https://github.com/scaleway/scaleway-sdk-js/issues/2226)) ([6292c4a](https://github.com/scaleway/scaleway-sdk-js/commit/6292c4a90c71fbacbe0719280e858e726330a220))
- **k8s:** support setting PodCidr, ServiceCidr, and ServiceDNSIP during cluster creation ([#2273](https://github.com/scaleway/scaleway-sdk-js/issues/2273)) ([4bc32ae](https://github.com/scaleway/scaleway-sdk-js/commit/4bc32ae469b35281ea9196f8984d5b6a716c3b1c))

# 1.5.0 (2025-06-18)

### Bug Fixes

- export locality ([#2200](https://github.com/scaleway/scaleway-sdk-js/issues/2200)) ([9f0a4ec](https://github.com/scaleway/scaleway-sdk-js/commit/9f0a4ec19e377cd90c5829604467c09a2088a38c))

### Features

- **k8s:** enable passing a security group ID at pool creation ([#2167](https://github.com/scaleway/scaleway-sdk-js/issues/2167)) ([ba1119f](https://github.com/scaleway/scaleway-sdk-js/commit/ba1119f6f6468b0fc8709c1c5abe9738e2fd5d9b))

# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## 2.0.0 (2025-01-XX)

### ⚠ BREAKING CHANGES

- packages are ESM only

### :gear: Features

- publish packages as ESM only

## [1.4.1](https://github.com/scaleway/scaleway-sdk-js/compare/@scaleway/sdk-k8s@1.4.0...@scaleway/sdk-k8s@1.4.1) (2025-05-26)

**Note:** Version bump only for package @scaleway/sdk-k8s

# [1.4.0](https://github.com/scaleway/scaleway-sdk-js/compare/@scaleway/sdk-k8s@1.3.1...@scaleway/sdk-k8s@1.4.0) (2025-05-19)

### Features

- **k8s:** add MigratePoolsToNewImages handler ([#2139](https://github.com/scaleway/scaleway-sdk-js/issues/2139)) ([e4e1b61](https://github.com/scaleway/scaleway-sdk-js/commit/e4e1b617b18e64aee71f4084884bad3dc11f7221))

## [1.3.1](https://github.com/scaleway/scaleway-sdk-js/compare/@scaleway/sdk-k8s@1.3.0...@scaleway/sdk-k8s@1.3.1) (2025-05-13)

**Note:** Version bump only for package @scaleway/sdk-k8s

# [1.3.0](https://github.com/scaleway/scaleway-sdk-js/compare/@scaleway/sdk-k8s@1.0.1...@scaleway/sdk-k8s@1.3.0) (2025-05-13)

### Bug Fixes

- **bundled:** remove bundled as it's buggy with deps inside pack with… ([#2096](https://github.com/scaleway/scaleway-sdk-js/issues/2096)) ([bf33ff1](https://github.com/scaleway/scaleway-sdk-js/commit/bf33ff1f9cdd951add94817dac27239c86ef5437))

### Features

- **k8s:** remove support for `sbsCsiEnabled` ([#2066](https://github.com/scaleway/scaleway-sdk-js/issues/2066)) ([41466e1](https://github.com/scaleway/scaleway-sdk-js/commit/41466e135fc33cab884bb1bb8cdcf918998d26e6))

# [1.2.0](https://github.com/scaleway/scaleway-sdk-js/compare/@scaleway/sdk-k8s@1.0.1...@scaleway/sdk-k8s@1.2.0) (2025-05-05)

### Features

- **k8s:** remove support for `sbsCsiEnabled` ([#2066](https://github.com/scaleway/scaleway-sdk-js/issues/2066)) ([41466e1](https://github.com/scaleway/scaleway-sdk-js/commit/41466e135fc33cab884bb1bb8cdcf918998d26e6))

# [1.1.0](https://github.com/scaleway/scaleway-sdk-js/compare/@scaleway/sdk-k8s@1.0.1...@scaleway/sdk-k8s@1.1.0) (2025-05-05)

### Features

- **k8s:** remove support for `sbsCsiEnabled` ([#2066](https://github.com/scaleway/scaleway-sdk-js/issues/2066)) ([41466e1](https://github.com/scaleway/scaleway-sdk-js/commit/41466e135fc33cab884bb1bb8cdcf918998d26e6))

## 1.0.1 (2025-04-28)

**Note:** Version bump only for package @scaleway/sdk-k8s
