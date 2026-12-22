// This file was automatically generated. DO NOT EDIT.
// If you have any remark or suggestion do not hesitate to open an issue.
import {
  API as ParentAPI,
  enrichForPagination,
  resolveOneOf,
  unmarshalServiceInfo,
  urlParams,
  validatePathParam,
  waitForResource,
  toApiLocality,
} from '@scaleway/sdk-client'
import type { Zone as ScwZone, Region as ScwRegion, ServiceInfo, WaitForOptions, ApiLocality, RequestOptions,} from '@scaleway/sdk-client'
import {NAMESPACE_TRANSIENT_STATUSES as NAMESPACE_TRANSIENT_STATUSES_ARTIFACTREGISTRY,REGISTRY_TRANSIENT_STATUSES as REGISTRY_TRANSIENT_STATUSES_ARTIFACTREGISTRY,} from './content.gen.js'
import {
  unmarshalArtifact,
  marshalCreateArtifactTagRequest,
  marshalCreateNamespaceRequest,
  marshalCreateRegistryRequest,
  unmarshalListArtifactsResponse,
  unmarshalListNamespacesResponse,
  unmarshalListRegistriesResponse,
  unmarshalListRepositoriesResponse,
  unmarshalNamespace,
  unmarshalRegistry,
  unmarshalRepository,
  marshalUpdateNamespaceRequest,
  marshalUpdateRegistryRequest,
} from './marshalling.gen.js'
import type {
  Artifact,
  CreateArtifactTagRequest,
  CreateNamespaceRequest,
  CreateRegistryRequest,
  DeleteArtifactTagsRequest,
  DeleteArtifactsRequest,
  DeleteNamespaceRequest,
  DeleteRegistryRequest,
  DeleteRepositoryRequest,
  GetArtifactRequest,
  GetNamespaceRequest,
  GetRegistryRequest,
  GetRepositoryRequest,
  ListArtifactsRequest,
  ListArtifactsResponse,
  ListNamespacesRequest,
  ListNamespacesResponse,
  ListRegistriesRequest,
  ListRegistriesResponse,
  ListRepositoriesRequest,
  ListRepositoriesResponse,
  Namespace,
  Registry,
  Repository,
  UpdateNamespaceRequest,
  UpdateRegistryRequest,
} from './types.gen.js'

const jsonContentHeaders = {
  'Content-Type': 'application/json; charset=utf-8',
}

/**
 * Artifact Registry v1alpha1 API.

This API allows you to manage your OCI compliant resources, containers, helm charts...
 */
export class API extends ParentAPI {
  /**
   * Locality of this API.
   * type ∈ {'zone','region','global','unspecified'}
   */
  public static readonly LOCALITY: ApiLocality =
    toApiLocality({
      regions: [
        'it-mil',
      ],
    })
  
  protected pageOfListRegistries = (request: Readonly<ListRegistriesRequest> = {}, options?: RequestOptions) =>
    this.client.fetch<ListRegistriesResponse>(
      {
        method: 'GET',
        path: `/artifact-registry/v1alpha1/regions/${validatePathParam('region', request.region ?? this.client.settings.defaultRegion)}/registries`,
        urlParams: urlParams(
          ['name', request.name],
          ['order_by', request.orderBy],
          ['page', request.page],
          ['page_size', request.pageSize ?? this.client.settings.defaultPageSize],  
          ...Object.entries(resolveOneOf([
            {default: this.client.settings.defaultProjectId,param: 'project_id',
              value: request.projectId,
            },
            {default: this.client.settings.defaultOrganizationId,param: 'organization_id',
              value: request.organizationId,
            },
          ])),
        ),
        signal: options?.signal,
      },
      unmarshalListRegistriesResponse,
    )
  
  /**
   * List registries. List all registries for an organization.
   *
   * @param request - The request {@link ListRegistriesRequest}
   * @returns A Promise of ListRegistriesResponse
   */
  listRegistries = (request: Readonly<ListRegistriesRequest> = {}, options?: RequestOptions) =>
    enrichForPagination('registries', this.pageOfListRegistries, request, options)

  
  /**
   * Get a registry. Retrieve information about a given registry.
   *
   * @param request - The request {@link GetRegistryRequest}
   * @returns A Promise of Registry
   */
  getRegistry = (request: Readonly<GetRegistryRequest>, options?: RequestOptions) =>
    this.client.fetch<Registry>(
      {
        method: 'GET',
        path: `/artifact-registry/v1alpha1/regions/${validatePathParam('region', request.region ?? this.client.settings.defaultRegion)}/registries/${validatePathParam('registryId', request.registryId)}`,
        signal: options?.signal,
      },
      unmarshalRegistry,
    )
  
  /**
   * Waits for {@link Registry} to be in a final state.
   *
   * @param request - The request {@link GetRegistryRequest}
   * @param options - The waiting options
   * @returns A Promise of Registry
   */
  waitForRegistry = (
    request: Readonly<GetRegistryRequest>,
    options?: Readonly<WaitForOptions<Registry>>,
  ) =>
    waitForResource(
      options?.stop ?? (res => Promise.resolve(!REGISTRY_TRANSIENT_STATUSES_ARTIFACTREGISTRY.includes(res.status))),
      this.getRegistry,
      request,
      options,
    )

  
  /**
   * Create a registry. Create a new registry. You must specify the `name` and the `project_id`.
   *
   * @param request - The request {@link CreateRegistryRequest}
   * @returns A Promise of Registry
   */
  createRegistry = (request: Readonly<CreateRegistryRequest>, options?: RequestOptions) =>
    this.client.fetch<Registry>(
      {
        body: JSON.stringify(
          marshalCreateRegistryRequest(request, this.client.settings),
        ),
        headers: { ...jsonContentHeaders, ...options?.headers },
        method: 'POST',
        path: `/artifact-registry/v1alpha1/regions/${validatePathParam('region', request.region ?? this.client.settings.defaultRegion)}/registries`,
        signal: options?.signal,
      },
      unmarshalRegistry,
    )

  
  /**
   * Update an existing registry. Update properties for a given registry.
   *
   * @param request - The request {@link UpdateRegistryRequest}
   * @returns A Promise of Registry
   */
  updateRegistry = (request: Readonly<UpdateRegistryRequest>, options?: RequestOptions) =>
    this.client.fetch<Registry>(
      {
        body: JSON.stringify(
          marshalUpdateRegistryRequest(request, this.client.settings),
        ),
        headers: { ...jsonContentHeaders, ...options?.headers },
        method: 'PATCH',
        path: `/artifact-registry/v1alpha1/regions/${validatePathParam('region', request.region ?? this.client.settings.defaultRegion)}/registries/${validatePathParam('registryId', request.registryId)}`,
        signal: options?.signal,
      },
      unmarshalRegistry,
    )

  
  /**
   * Delete a registry. Delete a given registry and all the namespaces it contains.
   *
   * @param request - The request {@link DeleteRegistryRequest}
   * @returns A Promise of Registry
   */
  deleteRegistry = (request: Readonly<DeleteRegistryRequest>, options?: RequestOptions) =>
    this.client.fetch<Registry>(
      {
        method: 'DELETE',
        path: `/artifact-registry/v1alpha1/regions/${validatePathParam('region', request.region ?? this.client.settings.defaultRegion)}/registries/${validatePathParam('registryId', request.registryId)}`,
        signal: options?.signal,
      },
      unmarshalRegistry,
    )

  
  protected pageOfListNamespaces = (request: Readonly<ListNamespacesRequest>, options?: RequestOptions) =>
    this.client.fetch<ListNamespacesResponse>(
      {
        method: 'GET',
        path: `/artifact-registry/v1alpha1/regions/${validatePathParam('region', request.region ?? this.client.settings.defaultRegion)}/namespaces`,
        urlParams: urlParams(
          ['name', request.name],
          ['order_by', request.orderBy],
          ['page', request.page],
          ['page_size', request.pageSize ?? this.client.settings.defaultPageSize],
          ['registry_id', request.registryId],
        ),
        signal: options?.signal,
      },
      unmarshalListNamespacesResponse,
    )
  
  /**
   * List namespaces. List all namespaces for a registry.
   *
   * @param request - The request {@link ListNamespacesRequest}
   * @returns A Promise of ListNamespacesResponse
   */
  listNamespaces = (request: Readonly<ListNamespacesRequest>, options?: RequestOptions) =>
    enrichForPagination('namespaces', this.pageOfListNamespaces, request, options)

  
  /**
   * Get a namespace. Retrieve information about a given namespace.
   *
   * @param request - The request {@link GetNamespaceRequest}
   * @returns A Promise of Namespace
   */
  getNamespace = (request: Readonly<GetNamespaceRequest>, options?: RequestOptions) =>
    this.client.fetch<Namespace>(
      {
        method: 'GET',
        path: `/artifact-registry/v1alpha1/regions/${validatePathParam('region', request.region ?? this.client.settings.defaultRegion)}/namespaces/${validatePathParam('namespaceId', request.namespaceId)}`,
        signal: options?.signal,
      },
      unmarshalNamespace,
    )
  
  /**
   * Waits for {@link Namespace} to be in a final state.
   *
   * @param request - The request {@link GetNamespaceRequest}
   * @param options - The waiting options
   * @returns A Promise of Namespace
   */
  waitForNamespace = (
    request: Readonly<GetNamespaceRequest>,
    options?: Readonly<WaitForOptions<Namespace>>,
  ) =>
    waitForResource(
      options?.stop ?? (res => Promise.resolve(!NAMESPACE_TRANSIENT_STATUSES_ARTIFACTREGISTRY.includes(res.status))),
      this.getNamespace,
      request,
      options,
    )

  
  /**
   * Create a namespace. Create a new Artifact Registry namespace. You must specify the `name` and the `registry_id`.
   *
   * @param request - The request {@link CreateNamespaceRequest}
   * @returns A Promise of Namespace
   */
  createNamespace = (request: Readonly<CreateNamespaceRequest>, options?: RequestOptions) =>
    this.client.fetch<Namespace>(
      {
        body: JSON.stringify(
          marshalCreateNamespaceRequest(request, this.client.settings),
        ),
        headers: { ...jsonContentHeaders, ...options?.headers },
        method: 'POST',
        path: `/artifact-registry/v1alpha1/regions/${validatePathParam('region', request.region ?? this.client.settings.defaultRegion)}/namespaces`,
        signal: options?.signal,
      },
      unmarshalNamespace,
    )

  
  /**
   * Update an existing namespace. Update properties for a given namespace.
   *
   * @param request - The request {@link UpdateNamespaceRequest}
   * @returns A Promise of Namespace
   */
  updateNamespace = (request: Readonly<UpdateNamespaceRequest>, options?: RequestOptions) =>
    this.client.fetch<Namespace>(
      {
        body: JSON.stringify(
          marshalUpdateNamespaceRequest(request, this.client.settings),
        ),
        headers: { ...jsonContentHeaders, ...options?.headers },
        method: 'PATCH',
        path: `/artifact-registry/v1alpha1/regions/${validatePathParam('region', request.region ?? this.client.settings.defaultRegion)}/namespaces/${validatePathParam('namespaceId', request.namespaceId)}`,
        signal: options?.signal,
      },
      unmarshalNamespace,
    )

  
  /**
   * Delete a namespace. Delete a given namespace and all the repositories it contains.
   *
   * @param request - The request {@link DeleteNamespaceRequest}
   * @returns A Promise of Namespace
   */
  deleteNamespace = (request: Readonly<DeleteNamespaceRequest>, options?: RequestOptions) =>
    this.client.fetch<Namespace>(
      {
        method: 'DELETE',
        path: `/artifact-registry/v1alpha1/regions/${validatePathParam('region', request.region ?? this.client.settings.defaultRegion)}/namespaces/${validatePathParam('namespaceId', request.namespaceId)}`,
        signal: options?.signal,
      },
      unmarshalNamespace,
    )

  
  protected pageOfListRepositories = (request: Readonly<ListRepositoriesRequest>, options?: RequestOptions) =>
    this.client.fetch<ListRepositoriesResponse>(
      {
        method: 'GET',
        path: `/artifact-registry/v1alpha1/regions/${validatePathParam('region', request.region ?? this.client.settings.defaultRegion)}/repositories`,
        urlParams: urlParams(
          ['name', request.name],
          ['namespace_id', request.namespaceId],
          ['order_by', request.orderBy],
          ['page', request.page],
          ['page_size', request.pageSize ?? this.client.settings.defaultPageSize],
        ),
        signal: options?.signal,
      },
      unmarshalListRepositoriesResponse,
    )
  
  /**
   * List Repositories.
   *
   * @param request - The request {@link ListRepositoriesRequest}
   * @returns A Promise of ListRepositoriesResponse
   */
  listRepositories = (request: Readonly<ListRepositoriesRequest>, options?: RequestOptions) =>
    enrichForPagination('repositories', this.pageOfListRepositories, request, options)

  
  /**
   * Retrieve information about a given OCI repository.
   *
   * @param request - The request {@link GetRepositoryRequest}
   * @returns A Promise of Repository
   */
  getRepository = (request: Readonly<GetRepositoryRequest>, options?: RequestOptions) =>
    this.client.fetch<Repository>(
      {
        method: 'GET',
        path: `/artifact-registry/v1alpha1/regions/${validatePathParam('region', request.region ?? this.client.settings.defaultRegion)}/repositories/${validatePathParam('repositoryId', request.repositoryId)}`,
        signal: options?.signal,
      },
      unmarshalRepository,
    )

  
  /**
   * Delete a given repository and all its associated artifacts.
   *
   * @param request - The request {@link DeleteRepositoryRequest}
   * @returns A Promise of Repository
   */
  deleteRepository = (request: Readonly<DeleteRepositoryRequest>, options?: RequestOptions) =>
    this.client.fetch<Repository>(
      {
        method: 'DELETE',
        path: `/artifact-registry/v1alpha1/regions/${validatePathParam('region', request.region ?? this.client.settings.defaultRegion)}/repositories/${validatePathParam('repositoryId', request.repositoryId)}`,
        signal: options?.signal,
      },
      unmarshalRepository,
    )

  
  protected pageOfListArtifacts = (request: Readonly<ListArtifactsRequest>, options?: RequestOptions) =>
    this.client.fetch<ListArtifactsResponse>(
      {
        method: 'GET',
        path: `/artifact-registry/v1alpha1/regions/${validatePathParam('region', request.region ?? this.client.settings.defaultRegion)}/artifacts`,
        urlParams: urlParams(
          ['order_by', request.orderBy],
          ['page', request.page],
          ['page_size', request.pageSize ?? this.client.settings.defaultPageSize],
          ['repository_id', request.repositoryId],
          ['tags_filter', request.tagsFilter],
        ),
        signal: options?.signal,
      },
      unmarshalListArtifactsResponse,
    )
  
  /**
   * List Artifacts.
   *
   * @param request - The request {@link ListArtifactsRequest}
   * @returns A Promise of ListArtifactsResponse
   */
  listArtifacts = (request: Readonly<ListArtifactsRequest>, options?: RequestOptions) =>
    enrichForPagination('artifacts', this.pageOfListArtifacts, request, options)

  
  /**
   * Retrieve information about a given artifact.
   *
   * @param request - The request {@link GetArtifactRequest}
   * @returns A Promise of Artifact
   */
  getArtifact = (request: Readonly<GetArtifactRequest>, options?: RequestOptions) =>
    this.client.fetch<Artifact>(
      {
        method: 'GET',
        path: `/artifact-registry/v1alpha1/regions/${validatePathParam('region', request.region ?? this.client.settings.defaultRegion)}/artifacts/${validatePathParam('artifactId', request.artifactId)}`,
        signal: options?.signal,
      },
      unmarshalArtifact,
    )

  
  /**
   * Delete one or many artifact(s), all its/their associated tags and all its/their associated blobs.
   *
   * @param request - The request {@link DeleteArtifactsRequest}
   */
  deleteArtifacts = (request: Readonly<DeleteArtifactsRequest> = {}, options?: RequestOptions) =>
    this.client.fetch<void>(
      {
        method: 'DELETE',
        path: `/artifact-registry/v1alpha1/regions/${validatePathParam('region', request.region ?? this.client.settings.defaultRegion)}/artifacts`,
        urlParams: urlParams(
          ['artifact_ids', request.artifactIds],
        ),
        signal: options?.signal,
      },
    )

  
  /**
   * Bind a given tag name to an artifact.
   *
   * @param request - The request {@link CreateArtifactTagRequest}
   * @returns A Promise of Artifact
   */
  createArtifactTag = (request: Readonly<CreateArtifactTagRequest>, options?: RequestOptions) =>
    this.client.fetch<Artifact>(
      {
        body: JSON.stringify(
          marshalCreateArtifactTagRequest(request, this.client.settings),
        ),
        headers: { ...jsonContentHeaders, ...options?.headers },
        method: 'POST',
        path: `/artifact-registry/v1alpha1/regions/${validatePathParam('region', request.region ?? this.client.settings.defaultRegion)}/artifacts/${validatePathParam('artifactId', request.artifactId)}/tags`,
        signal: options?.signal,
      },
      unmarshalArtifact,
    )

  
  /**
   * Remove one or many tag(s) from the artifact. The artifact is not deleted.
   *
   * @param request - The request {@link DeleteArtifactTagsRequest}
   * @returns A Promise of Artifact
   */
  deleteArtifactTags = (request: Readonly<DeleteArtifactTagsRequest>, options?: RequestOptions) =>
    this.client.fetch<Artifact>(
      {
        method: 'DELETE',
        path: `/artifact-registry/v1alpha1/regions/${validatePathParam('region', request.region ?? this.client.settings.defaultRegion)}/artifacts/${validatePathParam('artifactId', request.artifactId)}/tags`,
        urlParams: urlParams(
          ['names', request.names],
        ),
        signal: options?.signal,
      },
      unmarshalArtifact,
    )

  
}

