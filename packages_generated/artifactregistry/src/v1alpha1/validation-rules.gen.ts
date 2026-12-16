// This file was automatically generated. DO NOT EDIT.
// If you have any remark or suggestion do not hesitate to open an issue.

export const Artifact = {
  digest: {
    minLength: 1,
  },
  name: {
    minLength: 1,
  },
}

export const CreateArtifactTagRequest = {
  name: {
    pattern: /^[a-zA-Z0-9_][a-zA-Z0-9._-]{0,127}$/,
  },
}

export const CreateNamespaceRequest = {
  name: {
    pattern: /^[a-z0-9]+((\.|_|__|-+)[a-z0-9]+)*(\/[a-z0-9]+((\.|_|__|-+)[a-z0-9]+)*)*$/,
  },
}

export const CreateRegistryRequest = {
  name: {
    maxLength: 100,
    minLength: 1,
  },
}

export const ListArtifactsRequest = {
  page: {
    greaterThanOrEqual: 1,
  },
  pageSize: {
    greaterThanOrEqual: 1,
    lessThanOrEqual: 1000,
  },
}

export const ListNamespacesRequest = {
  page: {
    greaterThanOrEqual: 1,
  },
  pageSize: {
    greaterThanOrEqual: 1,
    lessThanOrEqual: 1000,
  },
}

export const ListRegistriesRequest = {
  page: {
    greaterThanOrEqual: 1,
  },
  pageSize: {
    greaterThanOrEqual: 1,
    lessThanOrEqual: 1000,
  },
}

export const ListRepositoriesRequest = {
  page: {
    greaterThanOrEqual: 1,
  },
  pageSize: {
    greaterThanOrEqual: 1,
    lessThanOrEqual: 1000,
  },
}

export const Repository = {
  name: {
    minLength: 1,
  },
}
