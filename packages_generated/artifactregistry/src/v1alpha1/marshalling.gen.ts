// This file was automatically generated. DO NOT EDIT.
// If you have any remark or suggestion do not hesitate to open an issue.
import randomName from '@scaleway/random-name'
import { isJSONObject, marshalBlobToScwFile, marshalDecimal, marshalMoney, marshalScwFile, marshalTimeSeries, resolveOneOf, unmarshalArrayOfObject, unmarshalDate, unmarshalDecimal, unmarshalMapOfObject, unmarshalMoney, unmarshalScwFile, unmarshalServiceInfo, unmarshalTimeSeries, unmarshalTimeSeriesPoint } from '@scaleway/sdk-client'
import type { Zone as ScwZone, Region as ScwRegion, DefaultValues } from '@scaleway/sdk-client'
import type {
  Artifact,
  Namespace,
  Registry,
  Repository,
  ListArtifactsResponse,
  ListNamespacesResponse,
  ListRegistriesResponse,
  ListRepositoriesResponse,
  CreateArtifactTagRequest,
  CreateNamespaceRequest,
  CreateRegistryRequest,
  UpdateNamespaceRequest,
  UpdateRegistryRequest,
} from './types.gen.js'

export const unmarshalArtifact = (data: unknown): Artifact => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'Artifact' failed as data isn't a dictionary.`,
    )
  }

  return {
    createdAt: unmarshalDate(data.created_at) ?? null,
    digest: data.digest,
    id: data.id,
    name: data.name,
    region: data.region,
    repositoryId: data.repository_id,
    size: data.size,
    srn: data.srn,
    status: data.status,
    tags: data.tags,
  } as Artifact
}

export const unmarshalNamespace = (data: unknown): Namespace => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'Namespace' failed as data isn't a dictionary.`,
    )
  }

  return {
    createdAt: unmarshalDate(data.created_at) ?? null,
    description: data.description,
    id: data.id,
    kmsKeyId: data.kms_key_id ?? null,
    name: data.name,
    region: data.region,
    registryId: data.registry_id,
    size: data.size,
    srn: data.srn,
    status: data.status,
    updatedAt: unmarshalDate(data.updated_at) ?? null,
  } as Namespace
}

export const unmarshalRegistry = (data: unknown): Registry => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'Registry' failed as data isn't a dictionary.`,
    )
  }

  return {
    createdAt: unmarshalDate(data.created_at) ?? null,
    defaultKmsKeyId: data.default_kms_key_id ?? null,
    description: data.description,
    hostname: data.hostname,
    id: data.id,
    name: data.name,
    organizationId: data.organization_id,
    projectId: data.project_id,
    region: data.region,
    size: data.size,
    srn: data.srn,
    status: data.status,
    updatedAt: unmarshalDate(data.updated_at) ?? null,
  } as Registry
}

export const unmarshalRepository = (data: unknown): Repository => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'Repository' failed as data isn't a dictionary.`,
    )
  }

  return {
    createdAt: unmarshalDate(data.created_at) ?? null,
    id: data.id,
    name: data.name,
    namespaceId: data.namespace_id,
    region: data.region,
    size: data.size,
    srn: data.srn,
    status: data.status,
    updatedAt: unmarshalDate(data.updated_at) ?? null,
  } as Repository
}

export const unmarshalListArtifactsResponse = (data: unknown): ListArtifactsResponse => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'ListArtifactsResponse' failed as data isn't a dictionary.`,
    )
  }

  return {
    artifacts: unmarshalArrayOfObject(data.artifacts, unmarshalArtifact),
    totalCount: data.total_count,
  } as ListArtifactsResponse
}

export const unmarshalListNamespacesResponse = (data: unknown): ListNamespacesResponse => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'ListNamespacesResponse' failed as data isn't a dictionary.`,
    )
  }

  return {
    namespaces: unmarshalArrayOfObject(data.namespaces, unmarshalNamespace),
    totalCount: data.total_count,
  } as ListNamespacesResponse
}

export const unmarshalListRegistriesResponse = (data: unknown): ListRegistriesResponse => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'ListRegistriesResponse' failed as data isn't a dictionary.`,
    )
  }

  return {
    registries: unmarshalArrayOfObject(data.registries, unmarshalRegistry),
    totalCount: data.total_count,
  } as ListRegistriesResponse
}

export const unmarshalListRepositoriesResponse = (data: unknown): ListRepositoriesResponse => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'ListRepositoriesResponse' failed as data isn't a dictionary.`,
    )
  }

  return {
    repositories: unmarshalArrayOfObject(data.repositories, unmarshalRepository),
    totalCount: data.total_count,
  } as ListRepositoriesResponse
}

export const marshalCreateArtifactTagRequest = (
  request: CreateArtifactTagRequest,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  name: request.name,
})

export const marshalCreateNamespaceRequest = (
  request: CreateNamespaceRequest,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  description: request.description,
  kms_key_id: request.kmsKeyId,
  name: request.name,
  registry_id: request.registryId,
})

export const marshalCreateRegistryRequest = (
  request: CreateRegistryRequest,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  default_kms_key_id: request.defaultKmsKeyId,
  description: request.description,
  name: request.name,
  project_id: request.projectId ?? defaults.defaultProjectId,
})

export const marshalUpdateNamespaceRequest = (
  request: UpdateNamespaceRequest,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  description: request.description,
  kms_key_id: request.kmsKeyId,
})

export const marshalUpdateRegistryRequest = (
  request: UpdateRegistryRequest,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  default_kms_key_id: request.defaultKmsKeyId,
  description: request.description,
})
