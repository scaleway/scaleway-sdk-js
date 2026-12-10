// This file was automatically generated. DO NOT EDIT.
// If you have any remark or suggestion do not hesitate to open an issue.
import type { Decimal, Money, ServiceInfo, Region as ScwRegion, ScwFile, TimeSeries, Zone as ScwZone} from '@scaleway/sdk-client'


export type DeploymentStatus =
  | 'unknown_status'
  | 'ready'
  | 'creating'
  | 'configuring'
  | 'deleting'
  | 'error'
  | 'locked'
  | 'locking'
  | 'unlocking'
  | 'deploying'
  | 'stopping'
  | 'starting'
  | 'stopped'
  | 'encryption_key_error'

export type EndpointServiceProtocol =
  | 'unknown_protocol'
  | 'tcp'
  | 'https'
  | 'mysql'

export type ListDatabasesRequestOrderBy =
  | 'name_asc'
  | 'name_desc'
  | 'size_asc'
  | 'size_desc'

export type ListDeploymentsRequestOrderBy =
  | 'created_at_desc'
  | 'created_at_asc'
  | 'name_asc'
  | 'name_desc'

export type ListUsersRequestOrderBy =
  | 'name_asc'
  | 'name_desc'

export interface NodePrivateNetworkDetails {
  /**
   * Name  of the node.
   */
  nodeName: string
  /**
   * The ClickHouse shard to which the node belongs to.
   */
  shard: number
  /**
   * The ClickHouse replica to which the node belongs to.
   */
  replica: number
  /**
   * Private static IP address of that node.
   */
  ipAddress: string
}


export interface EndpointPublicDetails {
}


export interface EndpointService {
  protocol: EndpointServiceProtocol
  port: number
}


export interface PrivateNetworkDetails {
  /**
   * UUID of the Private Network.
   */
  privateNetworkId: string
  /**
   * List of nodes belonging to this private network and their details.
   */
  nodes: NodePrivateNetworkDetails[]
}


export interface EndpointSpecPrivateNetworkSummary {
  /**
   * UUID of the Private Network.
   */
  privateNetworkId: string
}


export interface EndpointSpecPublicDetails {
}


export interface Endpoint {
  /**
   * Unique identifier of the endpoint.
   */
  id: string
  /**
   * DNS record associated with the endpoint.
   */
  dnsRecord: string
  /**
   * List of services associated with the endpoint.
   */
  services: EndpointService[]
  /**
   * Private Network endpoint details.
   *
   * One-of ('details'): at most one of 'privateNetwork', 'public' could be set.
   */
  privateNetwork?: PrivateNetworkDetails | null
  /**
   * Public endpoint details.
   *
   * One-of ('details'): at most one of 'privateNetwork', 'public' could be set.
   */
  public?: EndpointPublicDetails | null
  /**
   * Region of the deployment.
   */
  region: ScwRegion
  /**
   * The SRN of the endpoint.
   */
  srn: string
}


export interface EndpointSpec {
  /**
   *
   * One-of ('details'): at most one of 'public', 'privateNetwork' could be set.
   */
  public?: EndpointSpecPublicDetails | null
  /**
   *
   * One-of ('details'): at most one of 'public', 'privateNetwork' could be set.
   */
  privateNetwork?: EndpointSpecPrivateNetworkSummary | null
}


export interface Database {
  /**
   * Name of the database.
   */
  name: string
  /**
   * Size of the database.
   */
  size: number
  /**
   * Identifier of the deployment.
   */
  deploymentId: string
  /**
   * Region of the deployment.
   */
  region: ScwRegion
  /**
   * The SRN of the database.
   */
  srn: string
}


export interface Deployment {
  /**
   * Unique identifier.
   */
  id: string
  /**
   * Name of the deployment.
   */
  name: string
  /**
   * Organization ID.
   */
  organizationId: string
  /**
   * Project ID.
   */
  projectId: string
  /**
   * Status of the deployment.
   */
  status: DeploymentStatus
  /**
   * List of tags applied to the deployment.
   */
  tags: string[]
  /**
   * Creation date of the deployment.
   */
  createdAt?: Date | null
  /**
   * Last modification date of the deployment.
   */
  updatedAt?: Date | null
  /**
   * ClickHouse® version.
   */
  version: string
  /**
   * Number of replicas for the deployment.
   */
  replicaCount: number
  /**
   * Number of shards for the deployment.
   */
  shardCount: number
  /**
   * Minimum CPU count for the deployment.
   */
  cpuMin: number
  /**
   * Maximum CPU count for the deployment.
   */
  cpuMax: number
  /**
   * List of endpoints associated with the deployment.
   */
  endpoints: Endpoint[]
  /**
   * RAM per CPU count for the deployment (in GB).
   */
  ramPerCpu: number
  /**
   * For the `tiered` storage policy, controls when data is moved from the hot volume (Block Storage) to the cold volume (Object Storage). Data is moved once free space on the hot volume drops below this fraction of its capacity. Value between 0 and 1 (default 0.1, i.e. data is moved when the hot volume is 90% full).
   */
  moveFactor: number
  /**
   * ID of the Key Manager key encrypting the deployment data at rest. Empty if the deployment is not encrypted.
   */
  kmsKeyId?: string | null
  /**
   * Region of the deployment.
   */
  region: ScwRegion
  /**
   * The SRN of the deployment.
   */
  srn: string
}


export interface Preset {
  /**
   * Name of the preset.
   */
  name: string
  /**
   * Category of the preset.
   */
  category: string
  /**
   * Minimum CPU count for the preset.
   */
  cpuMin: number
  /**
   * Maximum CPU count for the preset.
   */
  cpuMax: number
  /**
   * RAM per CPU count for the preset (in GB).
   */
  ramPerCpu: number
  /**
   * Number of replicas for the preset.
   */
  replicaCount: number
  /**
   * Number of shards for the preset.
   */
  shardCount: number
}


export interface User {
  /**
   * Name of the user.
   */
  name: string
  /**
   * Indicates if the user is an administrator.
   */
  isAdmin: boolean
  /**
   * Identifier of the deployment.
   */
  deploymentId: string
  /**
   * Region of the deployment.
   */
  region: ScwRegion
  /**
   * The SRN of the user.
   */
  srn: string
}


export interface Version {
  /**
   * Deployment version.
   */
  version: string
  /**
   * Date of End of Life.
   */
  endOfLifeAt?: Date | null
}


export type CreateDatabaseRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * UUID of the deployment.
   */
  deploymentId: string
  /**
   * Name of the database.
   */
  name: string
}


export type CreateDeploymentRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * The Project ID on which the deployment will be created.
   */
  projectId?: string | null
  /**
   * Name of the deployment.
   */
  name: string
  /**
   * Tags to apply to the deployment.
   */
  tags?: string[] | null
  /**
   * ClickHouse® version to use for the deployment.
   */
  version: string
  /**
   * Number of replicas for the deployment.
   */
  replicaCount: number
  /**
   * Number of shard for the deployment.
   */
  shardCount?: number | null
  /**
   * Password for the initial user.
   */
  password: string
  /**
   * Minimum CPU count for the deployment.
   */
  cpuMin: number
  /**
   * Maximum CPU count for the deployment.
   */
  cpuMax: number
  /**
   * Endpoints to associate with the deployment.
   */
  endpoints?: EndpointSpec[] | null
  /**
   * RAM per CPU count for the deployment (in GB).
   */
  ramPerCpu: number
  /**
   * For the `tiered` storage policy, controls when data is moved from the hot volume (Block Storage) to the cold volume (Object Storage). Data is moved once free space on the hot volume drops below this fraction of its capacity. Value between 0 and 1 (default 0.1, i.e. data is moved when the hot volume is 90% full).
   */
  moveFactor?: number | null
  /**
   * ID of a Key Manager key of the Project, used to encrypt the deployment data at rest. The key must be enabled, with a symmetric encryption usage. Encryption can only be chosen at creation, it cannot be enabled, disabled or changed afterwards.
   */
  kmsKeyId?: string | null
}


export type CreateEndpointRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * UUID of the deployment.
   */
  deploymentId: string
  /**
   * Endpoint specification.
   */
  endpoint?: EndpointSpec | null
}


export type CreateUserRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * UUID of the deployment.
   */
  deploymentId: string
  /**
   * Name of the user.
   */
  name: string
  /**
   * Password for the user.
   */
  password: string
  /**
   * Indicates if the user is an administrator.
   */
  isAdmin: boolean
}


export type DeleteDatabaseRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * UUID of the deployment.
   */
  deploymentId: string
  /**
   * Name of the database to delete.
   */
  name: string
}


export type DeleteDeploymentRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * UUID of the deployment to delete.
   */
  deploymentId: string
}


export type DeleteEndpointRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * UUID of the Endpoint to delete.
   */
  endpointId: string
}


export type DeleteUserRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * UUID of the deployment.
   */
  deploymentId: string
  /**
   * Name of the user to delete.
   */
  name: string
}


export type GetDeploymentCertificateRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * UUID of the deployment.
   */
  deploymentId: string
}


export type GetDeploymentRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * UUID of the deployment.
   */
  deploymentId: string
}


export type ListDatabasesRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * UUID of the deployment.
   */
  deploymentId: string
  /**
   * Name of the database to filter by.
   */
  name?: string | null
  /**
   * Criteria to use when ordering database listings.
   */
  orderBy?: ListDatabasesRequestOrderBy | null
  page?: number | null
  pageSize?: number | null
}


export interface ListDatabasesResponse {
  /**
   * List of databases associated with the deployment.
   */
  databases: Database[]
  /**
   * Total count of databases associated with the deployment.
   */
  totalCount: number
}


export type ListDeploymentsRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * List deployments with a given tag.
   */
  tags?: string[] | null
  /**
   * Lists deployments that match a name pattern.
   */
  name?: string | null
  /**
   * Criteria to use when ordering deployment listings.
   */
  orderBy?: ListDeploymentsRequestOrderBy | null
  /**
   * Organization ID the deployment belongs to.
   */
  organizationId?: string | null
  /**
   * Project ID the deployment belongs to.
   */
  projectId?: string | null
  page?: number | null
  pageSize?: number | null
}


export interface ListDeploymentsResponse {
  /**
   * List of all deployments available in an Organization or Project.
   */
  deployments: Deployment[]
  /**
   * Total count of deployments available in an Organization or Project.
   */
  totalCount: number
}


export type ListPresetsRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  page?: number | null
  pageSize?: number | null
}


export interface ListPresetsResponse {
  /**
   * List of available presets.
   */
  presets: Preset[]
  /**
   * Total count of presets available.
   */
  totalCount: number
}


export type ListUsersRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * UUID of the deployment.
   */
  deploymentId: string
  /**
   * Name of the user to filter by.
   */
  name?: string | null
  /**
   * Criteria to use when ordering user listings.
   */
  orderBy?: ListUsersRequestOrderBy | null
  page?: number | null
  pageSize?: number | null
}


export interface ListUsersResponse {
  /**
   * List of users associated with the deployment.
   */
  users: User[]
  /**
   * Total count of users associated with the deployment.
   */
  totalCount: number
}


export type ListVersionsRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  version?: string | null
  page?: number | null
  pageSize?: number | null
}


export interface ListVersionsResponse {
  /**
   * Available deployment version.
   */
  versions: Version[]
  /**
   * Total count of deployment version available.
   */
  totalCount: number
}


export type StartDeploymentRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * UUID of the deployment.
   */
  deploymentId: string
}


export type StopDeploymentRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * UUID of the deployment.
   */
  deploymentId: string
}


export type UpdateDeploymentRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * UUID of the deployment to update.
   */
  deploymentId: string
  /**
   * Name of the deployment.
   */
  name?: string | null
  /**
   * Tags of a deployment.
   */
  tags?: string[] | null
  /**
   * Minimum CPU count for the deployment.
   */
  cpuMin?: number | null
  /**
   * Maximum CPU count for the deployment.
   */
  cpuMax?: number | null
  /**
   * Number of replicas for the deployment.
   */
  replicaCount?: number | null
  /**
   * For the `tiered` storage policy, controls when data is moved from the hot volume (Block Storage) to the cold volume (Object Storage). Data is moved once free space on the hot volume drops below this fraction of its capacity. Value between 0 and 1 (default 0.1, i.e. data is moved when the hot volume is 90% full).
   */
  moveFactor?: number | null
}


export type UpdateUserRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * UUID of the deployment.
   */
  deploymentId: string
  /**
   * Name of the user.
   */
  name: string
  /**
   * New password for the user.
   */
  password?: string | null
  /**
   * Updates the user administrator permissions.
   */
  isAdmin?: boolean | null
}


