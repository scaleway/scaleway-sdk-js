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
  description: {
    maxLength: 500,
    pattern: /^([^\x00-\x1F\x7F-\x9F]|[\r\n\t])*$/,
  },
  name: {
    maxLength: 100,
    pattern: /^[a-z0-9]+([_-]+[a-z0-9]+)*$/,
  },
}

export const CreateRegistryRequest = {
  description: {
    maxLength: 500,
    pattern: /^([^\x00-\x1F\x7F-\x9F]|[\r\n\t])*$/,
  },
  name: {
    maxLength: 100,
    minLength: 1,
    pattern: /^[^\x00-\x1F\x7F-\x9F]+$/,
  },
}

export const ListArtifactsRequest = {
  page: {
    greaterThanOrEqual: 1,
    lessThanOrEqual: 1000,
  },
  pageSize: {
    greaterThanOrEqual: 1,
    lessThanOrEqual: 1000,
  },
}

export const ListNamespacesRequest = {
  name: {
    maxLength: 100,
    pattern: /^[a-z0-9._-]*$/,
  },
  page: {
    greaterThanOrEqual: 1,
    lessThanOrEqual: 1000,
  },
  pageSize: {
    greaterThanOrEqual: 1,
    lessThanOrEqual: 1000,
  },
}

export const ListRegistriesRequest = {
  name: {
    maxLength: 100,
    pattern: /^[^\x00-\x1F\x7F-\x9F]*$/,
  },
  page: {
    greaterThanOrEqual: 1,
    lessThanOrEqual: 1000,
  },
  pageSize: {
    greaterThanOrEqual: 1,
    lessThanOrEqual: 1000,
  },
}

export const ListRepositoriesRequest = {
  name: {
    maxLength: 255,
    pattern: /^([a-z0-9]+((\.|_|__|-+)[a-z0-9]+)*(\/[a-z0-9]+((\.|_|__|-+)[a-z0-9]+)*)*)?$/,
  },
  page: {
    greaterThanOrEqual: 1,
    lessThanOrEqual: 1000,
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

export const UpdateNamespaceRequest = {
  description: {
    maxLength: 500,
    pattern: /^([^\x00-\x1F\x7F-\x9F]|[\r\n\t])*$/,
  },
}

export const UpdateRegistryRequest = {
  description: {
    maxLength: 500,
    pattern: /^([^\x00-\x1F\x7F-\x9F]|[\r\n\t])*$/,
  },
}
