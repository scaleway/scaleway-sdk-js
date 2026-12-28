// This file was automatically generated. DO NOT EDIT.
// If you have any remark or suggestion do not hesitate to open an issue.
import type { Decimal, Money, ServiceInfo, Region as ScwRegion, ScwFile, TimeSeries, Zone as ScwZone} from '@scaleway/sdk-client'


export type ArtifactStatus =
  | 'unknown_status'
  | 'ready'
  | 'locked'

export type ListArtifactsRequestOrderBy =
  | 'created_at_asc'
  | 'created_at_desc'
  | 'name_asc'
  | 'name_desc'

export type ListArtifactsRequestTagsFilter =
  | 'all'
  | 'tagged_only'
  | 'untagged_only'

export type ListNamespacesRequestOrderBy =
  | 'created_at_asc'
  | 'created_at_desc'
  | 'name_asc'
  | 'name_desc'

export type ListRegistriesRequestOrderBy =
  | 'created_at_asc'
  | 'created_at_desc'
  | 'name_asc'
  | 'name_desc'

export type ListRepositoriesRequestOrderBy =
  | 'created_at_asc'
  | 'created_at_desc'
  | 'name_asc'
  | 'name_desc'

export type NamespaceStatus =
  | 'unknown_status'
  | 'ready'
  | 'deleting'
  | 'locked'
  | 'key_rotating'

export type RegistryStatus =
  | 'unknown_status'
  | 'ready'
  | 'deleting'
  | 'locked'

export type RepositoryStatus =
  | 'unknown_status'
  | 'ready'
  | 'locked'

export interface Artifact {
  /**
   * Artifact ID.
   */
  id: string
  /**
   * ID of the Repository the artifact is bound to.
   */
  repositoryId: string
  /**
   * The full path name that identify the artifact.
   */
  name: string
  /**
   * Digest of the artifact.
   */
  digest: string
  /**
   * Size of the artifact.
   */
  size: number
  /**
   * Artifact status.
   */
  status: ArtifactStatus
  /**
   * Date and time of creation.
   */
  createdAt?: Date | null
  /**
   * Region.
   */
  region: ScwRegion
  /**
   * List of bound tags.
   */
  tags: string[]
  /**
   * The SRN of the artifact.
   */
  srn: string
}


export interface Namespace {
  /**
   * Namespace ID.
   */
  id: string
  /**
   * Namespace name, unique in a registry_id.
   */
  name: string
  /**
   * Description of the namespace.
   */
  description: string
  /**
   * Namespace status.
   */
  status: NamespaceStatus
  /**
   * Date and time of creation.
   */
  createdAt?: Date | null
  /**
   * Date and time of last update.
   */
  updatedAt?: Date | null
  /**
   * The KMS Key ID used to encrypt the data.
   */
  kmsKeyId?: string | null
  /**
   * Region.
   */
  region: ScwRegion
  /**
   * The SRN of the namespace.
   */
  srn: string
  /**
   * Registry ID the namespace belongs to.
   */
  registryId: string
  /**
   * Namespace total size in bytes; the cumulated repositories size.
   */
  size: number
}


export interface Registry {
  /**
   * Registry ID.
   */
  id: string
  /**
   * Registry name, unique in a project_id.
   */
  name: string
  /**
   * Description of the registry.
   */
  description: string
  /**
   * Registry status.
   */
  status: RegistryStatus
  /**
   * Date and time of creation.
   */
  createdAt?: Date | null
  /**
   * Date and time of last update.
   */
  updatedAt?: Date | null
  /**
   * The KMS Key ID used by the namespaces to encrypt the data.
   */
  defaultKmsKeyId?: string | null
  /**
   * The hostname of the registry.
   */
  hostname: string
  /**
   * Region.
   */
  region: ScwRegion
  /**
   * The SRN of the registry.
   */
  srn: string
  /**
   * Project ID the registry belongs to.
   */
  projectId: string
  /**
   * Organization ID the registry belongs to.
   */
  organizationId: string
  /**
   * Registry total size in bytes; the cumulated namespaces size.
   */
  size: number
}


export interface Repository {
  /**
   * Repository ID.
   */
  id: string
  /**
   * Repository name.
   */
  name: string
  /**
   * Namespace ID in which the repository is located into.
   */
  namespaceId: string
  /**
   * Repository status.
   */
  status: RepositoryStatus
  /**
   * Repository total size in bytes.
   */
  size: number
  /**
   * Date on which the repository was created.
   */
  createdAt?: Date | null
  /**
   * Date on which the repository was last updated.
   */
  updatedAt?: Date | null
  /**
   * Region.
   */
  region: ScwRegion
  /**
   * The SRN of the repository.
   */
  srn: string
}


export type CreateArtifactTagRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * ID of the artifact to attach the tag to.
   */
  artifactId: string
  /**
   * Name of the tag.
   */
  name: string
}


export type CreateNamespaceRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * Namespace name.
   */
  name: string
  /**
   * Namespace description.
   */
  description?: string | null
  /**
   * The KMS Key ID used to encrypt the data.
   */
  kmsKeyId?: string | null
  /**
   * Registry ID the namespace belongs to.
   */
  registryId: string
}


export type CreateRegistryRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * Registry name.
   */
  name: string
  /**
   * Registry description.
   */
  description?: string | null
  /**
   * Project ID on which the registry will be created.
   */
  projectId?: string | null
  /**
   * The default KMS Key ID populated to namespaces.
   */
  defaultKmsKeyId?: string | null
}


export type DeleteArtifactTagsRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * ID of the artifact to detach the tag from.
   */
  artifactId: string
  /**
   * Names of the tags to delete.
   */
  names: string[]
}


export type DeleteArtifactsRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  artifactIds?: string[] | null
}


export type DeleteNamespaceRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * ID of the namespace to delete.
   */
  namespaceId: string
}


export type DeleteRegistryRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * ID of the registry to delete.
   */
  registryId: string
}


export type DeleteRepositoryRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * ID of the repository to delete.
   */
  repositoryId: string
}


export type GetArtifactRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * ID of the artifact to get.
   */
  artifactId: string
}


export type GetNamespaceRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * ID of the namespace to get.
   */
  namespaceId: string
}


export type GetRegistryRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * ID of the registry to get.
   */
  registryId: string
}


export type GetRepositoryRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * ID of the repository to get.
   */
  repositoryId: string
}


export type ListArtifactsRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * Page number to return for artifacts, from the paginated results.
   */
  page?: number | null
  /**
   * Maximum number of artifacts per page.
   */
  pageSize?: number | null
  /**
   * Sort order of returned artifacts, defaults to `created_at_asc`.
   */
  orderBy?: ListArtifactsRequestOrderBy | null
  /**
   * Repository ID on which to filter the returned artifacts.
   */
  repositoryId: string
  /**
   * Filter on artifacts that are tagged or untagged (sha256 addressed).
   */
  tagsFilter?: ListArtifactsRequestTagsFilter | null
}


export interface ListArtifactsResponse {
  /**
   * Paginated list of artifacts that match the selected filters.
   */
  artifacts: Artifact[]
  /**
   * Total number of artifacts that match the selected filters.
   */
  totalCount: number
}


export type ListNamespacesRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * Page number to return for namespaces, from the paginated results.
   */
  page?: number | null
  /**
   * Maximum number of namespaces per page.
   */
  pageSize?: number | null
  /**
   * Sort order of returned namespaces, defaults to `created_at_asc`.
   */
  orderBy?: ListNamespacesRequestOrderBy | null
  /**
   * Name on which to filter the returned namespaces (partial match).
   */
  name?: string | null
  /**
   * Registry ID the namespace belongs to.
   */
  registryId: string
}


export interface ListNamespacesResponse {
  /**
   * Paginated list of namespaces that match the selected filters.
   */
  namespaces: Namespace[]
  /**
   * Total number of namespaces that match the selected filters.
   */
  totalCount: number
}


export type ListRegistriesRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * Page number to return for registries, from the paginated results.
   */
  page?: number | null
  /**
   * Maximum number of registries per page.
   */
  pageSize?: number | null
  /**
   * Sort order of returned registries, defaults to `created_at_asc`.
   */
  orderBy?: ListRegistriesRequestOrderBy | null
  /**
   * Name on which to filter the returned registries (partial match).
   */
  name?: string | null
  /**
   * Project ID on which to filter on.
   *
   * One-of ('scope'): at most one of 'projectId', 'organizationId' could be set.
   */
  projectId?: string | null
  /**
   * Organization ID on which to filter on.
   *
   * One-of ('scope'): at most one of 'projectId', 'organizationId' could be set.
   */
  organizationId?: string | null
}


export interface ListRegistriesResponse {
  /**
   * Paginated list of registries that match the selected filters.
   */
  registries: Registry[]
  /**
   * Total number of registries that match the selected filters.
   */
  totalCount: number
}


export type ListRepositoriesRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * Page number to return for repositories, from the paginated results.
   */
  page?: number | null
  /**
   * Maximum number of repositories per page.
   */
  pageSize?: number | null
  /**
   * Sort order of returned repositories, defaults to `created_at_asc`.
   */
  orderBy?: ListRepositoriesRequestOrderBy | null
  /**
   * Namespace ID on which to filter the returned repositories.
   */
  namespaceId: string
  /**
   * Name on which to filter the returned repositories (partial match).
   */
  name?: string | null
}


export interface ListRepositoriesResponse {
  /**
   * Paginated list of repositories that match the selected filters.
   */
  repositories: Repository[]
  /**
   * Total number of repositories that match the selected filters.
   */
  totalCount: number
}


export type UpdateNamespaceRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * ID of the namespace to update.
   */
  namespaceId: string
  /**
   * Namespace description.
   */
  description?: string | null
  /**
   * The KMS Key ID used to encrypt the data.
   */
  kmsKeyId?: string | null
}


export type UpdateRegistryRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * ID of the registry to update.
   */
  registryId: string
  /**
   * Registry description.
   */
  description?: string | null
  /**
   * The default KMS Key ID populated to namespaces.
   */
  defaultKmsKeyId?: string | null
}


