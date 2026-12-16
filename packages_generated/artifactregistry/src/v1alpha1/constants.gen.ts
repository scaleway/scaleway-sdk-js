// This file was automatically generated. DO NOT EDIT.
// If you have any remark or suggestion do not hesitate to open an issue.
import type {
  ArtifactStatus,
  ListArtifactsRequestOrderBy,
  ListArtifactsRequestTagsFilter,
  ListNamespacesRequestOrderBy,
  ListRegistriesRequestOrderBy,
  ListRepositoriesRequestOrderBy,
  NamespaceStatus,
  RegistryStatus,
  RepositoryStatus,
} from './types.gen.js'


/** Lists all values of the enum {@link ArtifactStatus}. */
export const ARTIFACT_STATUSES: ArtifactStatus[] = [
  'unknown_status',
  'ready',
  'locked',
]

/** Lists all values of the enum {@link ListArtifactsRequestOrderBy}. */
export const LIST_ARTIFACTS_REQUEST_ORDER_BIES: ListArtifactsRequestOrderBy[] = [
  'created_at_asc',
  'created_at_desc',
  'name_asc',
  'name_desc',
]

/** Lists all values of the enum {@link ListArtifactsRequestTagsFilter}. */
export const LIST_ARTIFACTS_REQUEST_TAGS_FILTERS: ListArtifactsRequestTagsFilter[] = [
  'all',
  'tagged_only',
  'untagged_only',
]

/** Lists all values of the enum {@link ListNamespacesRequestOrderBy}. */
export const LIST_NAMESPACES_REQUEST_ORDER_BIES: ListNamespacesRequestOrderBy[] = [
  'created_at_asc',
  'created_at_desc',
  'name_asc',
  'name_desc',
]

/** Lists all values of the enum {@link ListRegistriesRequestOrderBy}. */
export const LIST_REGISTRIES_REQUEST_ORDER_BIES: ListRegistriesRequestOrderBy[] = [
  'created_at_asc',
  'created_at_desc',
  'name_asc',
  'name_desc',
]

/** Lists all values of the enum {@link ListRepositoriesRequestOrderBy}. */
export const LIST_REPOSITORIES_REQUEST_ORDER_BIES: ListRepositoriesRequestOrderBy[] = [
  'created_at_asc',
  'created_at_desc',
  'name_asc',
  'name_desc',
]

/** Lists all values of the enum {@link NamespaceStatus}. */
export const NAMESPACE_STATUSES: NamespaceStatus[] = [
  'unknown_status',
  'ready',
  'deleting',
  'locked',
  'key_rotating',
]

/** Lists all values of the enum {@link RegistryStatus}. */
export const REGISTRY_STATUSES: RegistryStatus[] = [
  'unknown_status',
  'ready',
  'deleting',
  'locked',
]

/** Lists all values of the enum {@link RepositoryStatus}. */
export const REPOSITORY_STATUSES: RepositoryStatus[] = [
  'unknown_status',
  'ready',
  'locked',
]

