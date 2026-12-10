// This file was automatically generated. DO NOT EDIT.
// If you have any remark or suggestion do not hesitate to open an issue.
import type { Decimal, Money, ServiceInfo, Region as ScwRegion, ScwFile, TimeSeries, Zone as ScwZone} from '@scaleway/sdk-client'


export type ObsDatasourceInfoDataType =
  | 'unknown_data_type'
  | 'metrics'
  | 'logs'
  | 'traces'

export type ObsExporterInfoDestinationType =
  | 'unknown_destination_type'
  | 'datadog'
  | 'otlp'

export type ResourceType =
  | 'unknown_type'
  | 'instance_server'
  | 'instance_volume'
  | 'instance_image'
  | 'instance_security_group'
  | 'instance_private_nic'
  | 'instance_snapshot'
  | 'instance_placement_group'
  | 'instance_template'
  | 'k8s_cluster'
  | 'k8s_pool'
  | 'k8s_node'
  | 'domain_domain'
  | 'dns_zone'
  | 'vpc_private_network'
  | 'vpc_vpc'
  | 'vpg_gateway'
  | 'apple_silicon_server'
  | 'rdb_instance'
  | 'rdb_snapshot'
  | 'rdb_backup'
  | 'baremetal_server'
  | 'tem_domain'
  | 'lb_server'
  | 'serverless_functions_function'
  | 'serverless_containers_container'
  | 'serverless_containers_namespace'
  | 'serverless_containers_domain'
  | 'serverless_containers_trigger'
  | 'wbh_hosting'
  | 'redis_cluster'
  | 'sm_secret'
  | 'kms_key'
  | 'edg_pipeline'
  | 'mnq_nats_account'
  | 'sbs_volume'
  | 'sbs_snapshot'
  | 'iam_ssh_key'
  | 'serverless_job_definition'
  | 'serverless_sqldb_database'
  | 'serverless_sqldb_backup'
  | 'datalab'
  | 'mgdb_instance'
  | 'mgdb_snapshot'
  | 'ifr_deployment'
  | 'ifr_model'
  | 'gapi_batch'
  | 'dtwh_deployment'
  | 'obs_datasource'
  | 'obs_exporter'
  | 'svpn_vpn_gateway'
  | 'svpn_customer_gateway'
  | 'svpn_connection'
  | 'svpn_routing_policy'
  | 'kafk_cluster'
  | 'sedb_cluster'
  | 'autoscaling_group'
  | 'wofl_definition'
  | 'wofl_run'
  | 'kvdb_instance'
  | 'kvdb_snapshot'

export type SearchResourcesRequestOrderBy =
  | 'relevance'
  | 'created_at_asc'
  | 'created_at_desc'
  | 'modified_at_asc'
  | 'modified_at_desc'
  | 'name_asc'
  | 'name_desc'
  | 'type_asc'
  | 'type_desc'

export interface BrmServerInfo {
  /**
   * IP address of the Baremetal server.
   */
  ip: string
}


export interface IamSSHKeyInfo {
  /**
   * Fingerprint of the SSH key.
   */
  fingerprint: string
}


export interface ObsDatasourceInfo {
  /**
   * Type of data handled by the OBS datasource.
   */
  type: ObsDatasourceInfoDataType
}


export interface ObsExporterInfo {
  /**
   * Destination type of the OBS exporter.
   */
  destinationType: ObsExporterInfoDestinationType
}


export interface ServerlessContainersContainerInfo {
  /**
   * ID of the Namespace the Serverless Container belongs to.
   */
  namespaceId: string
}


export interface ServerlessFunctionsFunctionInfo {
  /**
   * ID of the Namespace the Serverless Function belongs to.
   */
  namespaceId: string
}


export interface ServerlessSqldbBackupInfo {
  /**
   * ID of the Serverless SQL Database the backup belongs to.
   */
  databaseId: string
}


export interface VpcPrivateNetworkInfo {
  /**
   * ID of the VPC the Private Network belongs to.
   */
  vpcId: string
}


export interface WoflDefinitionInfo {
  workflowId: string
}


export interface WoflRunInfo {
  workflowId: string
}


export interface Resource {
  /**
   * ID of the resource.
   */
  id: string
  /**
   * Name of the resource.
   */
  name?: string | null
  /**
   * ID of the Project the resource belongs to.
   */
  projectId?: string | null
  /**
   * ID of the Organization the resource belongs to.
   */
  organizationId: string
  /**
   * Type of the resource.
   */
  type: ResourceType
  /**
   * Locality the resource is in if this is a global resource.
   *
   * One-of ('locality'): at most one of 'global', 'zone', 'region' could be set.
   */
  global?: boolean | null
  /**
   * Locality the resource is in if this is a zonal resource.
   *
   * One-of ('locality'): at most one of 'global', 'zone', 'region' could be set.
   */
  zone?: ScwZone | null
  /**
   * Locality the resource is in if this is a regional resource.
   *
   * One-of ('locality'): at most one of 'global', 'zone', 'region' could be set.
   */
  region?: ScwRegion | null
  /**
   * Additional information for a VPC Private Network.
   *
   * One-of ('info'): at most one of 'vpcPrivateNetworkInfo', 'serverlessFunctionsFunctionInfo', 'serverlessContainersContainerInfo', 'serverlessSqldbBackupInfo', 'baremetalServerInfo', 'iamSshKeyInfo', 'obsDatasourceInfo', 'obsExporterInfo', 'woflDefinitionInfo', 'woflRunInfo' could be set.
   */
  vpcPrivateNetworkInfo?: VpcPrivateNetworkInfo | null
  /**
   * Additional information for a Serverless Function.
   *
   * One-of ('info'): at most one of 'vpcPrivateNetworkInfo', 'serverlessFunctionsFunctionInfo', 'serverlessContainersContainerInfo', 'serverlessSqldbBackupInfo', 'baremetalServerInfo', 'iamSshKeyInfo', 'obsDatasourceInfo', 'obsExporterInfo', 'woflDefinitionInfo', 'woflRunInfo' could be set.
   */
  serverlessFunctionsFunctionInfo?: ServerlessFunctionsFunctionInfo | null
  /**
   * Additional information for a Serverless Container.
   *
   * One-of ('info'): at most one of 'vpcPrivateNetworkInfo', 'serverlessFunctionsFunctionInfo', 'serverlessContainersContainerInfo', 'serverlessSqldbBackupInfo', 'baremetalServerInfo', 'iamSshKeyInfo', 'obsDatasourceInfo', 'obsExporterInfo', 'woflDefinitionInfo', 'woflRunInfo' could be set.
   */
  serverlessContainersContainerInfo?: ServerlessContainersContainerInfo | null
  /**
   * Additional information for a Serverless SQL database backup.
   *
   * One-of ('info'): at most one of 'vpcPrivateNetworkInfo', 'serverlessFunctionsFunctionInfo', 'serverlessContainersContainerInfo', 'serverlessSqldbBackupInfo', 'baremetalServerInfo', 'iamSshKeyInfo', 'obsDatasourceInfo', 'obsExporterInfo', 'woflDefinitionInfo', 'woflRunInfo' could be set.
   */
  serverlessSqldbBackupInfo?: ServerlessSqldbBackupInfo | null
  /**
   * Additional information for a Baremetal server.
   *
   * One-of ('info'): at most one of 'vpcPrivateNetworkInfo', 'serverlessFunctionsFunctionInfo', 'serverlessContainersContainerInfo', 'serverlessSqldbBackupInfo', 'baremetalServerInfo', 'iamSshKeyInfo', 'obsDatasourceInfo', 'obsExporterInfo', 'woflDefinitionInfo', 'woflRunInfo' could be set.
   */
  baremetalServerInfo?: BrmServerInfo | null
  /**
   * Additional information for an IAM SSH key.
   *
   * One-of ('info'): at most one of 'vpcPrivateNetworkInfo', 'serverlessFunctionsFunctionInfo', 'serverlessContainersContainerInfo', 'serverlessSqldbBackupInfo', 'baremetalServerInfo', 'iamSshKeyInfo', 'obsDatasourceInfo', 'obsExporterInfo', 'woflDefinitionInfo', 'woflRunInfo' could be set.
   */
  iamSshKeyInfo?: IamSSHKeyInfo | null
  /**
   * Additional information for an OBS datasource.
   *
   * One-of ('info'): at most one of 'vpcPrivateNetworkInfo', 'serverlessFunctionsFunctionInfo', 'serverlessContainersContainerInfo', 'serverlessSqldbBackupInfo', 'baremetalServerInfo', 'iamSshKeyInfo', 'obsDatasourceInfo', 'obsExporterInfo', 'woflDefinitionInfo', 'woflRunInfo' could be set.
   */
  obsDatasourceInfo?: ObsDatasourceInfo | null
  /**
   * Additional information for an OBS exporter.
   *
   * One-of ('info'): at most one of 'vpcPrivateNetworkInfo', 'serverlessFunctionsFunctionInfo', 'serverlessContainersContainerInfo', 'serverlessSqldbBackupInfo', 'baremetalServerInfo', 'iamSshKeyInfo', 'obsDatasourceInfo', 'obsExporterInfo', 'woflDefinitionInfo', 'woflRunInfo' could be set.
   */
  obsExporterInfo?: ObsExporterInfo | null
  /**
   * Creation date.
   */
  createdAt?: Date | null
  /**
   * Last update date.
   */
  updatedAt?: Date | null
  /**
   *
   * One-of ('info'): at most one of 'vpcPrivateNetworkInfo', 'serverlessFunctionsFunctionInfo', 'serverlessContainersContainerInfo', 'serverlessSqldbBackupInfo', 'baremetalServerInfo', 'iamSshKeyInfo', 'obsDatasourceInfo', 'obsExporterInfo', 'woflDefinitionInfo', 'woflRunInfo' could be set.
   */
  woflDefinitionInfo?: WoflDefinitionInfo | null
  /**
   *
   * One-of ('info'): at most one of 'vpcPrivateNetworkInfo', 'serverlessFunctionsFunctionInfo', 'serverlessContainersContainerInfo', 'serverlessSqldbBackupInfo', 'baremetalServerInfo', 'iamSshKeyInfo', 'obsDatasourceInfo', 'obsExporterInfo', 'woflDefinitionInfo', 'woflRunInfo' could be set.
   */
  woflRunInfo?: WoflRunInfo | null
}


export type SearchResourcesRequest = {
  /**
   * Search query.
   */
  query: string
  /**
   * ID of the Organization to search in.
   */
  organizationId?: string | null
  /**
   * List of Project IDs to filter the resources by.
   */
  projectIds?: string[] | null
  /**
   * List of resource types to filter the resources by.
   */
  types?: ResourceType[] | null
  /**
   * List of scopes (zones, regions, or global) to filter the resources by.
   */
  localities?: string[] | null
  /**
   * Filter resources created after this timestamp.
   */
  createdAfter?: Date | null
  /**
   * Filter resources created before this timestamp.
   */
  createdBefore?: Date | null
  /**
   * Filter resources modified after this timestamp.
   */
  modifiedAfter?: Date | null
  /**
   * Filter resources modified before this timestamp.
   */
  modifiedBefore?: Date | null
  /**
   * Leave empty or omit to fetch the first page.
   */
  pageToken?: string | null
  /**
   * Number of resources to retrieve per page.
   */
  pageSize?: number | null
  /**
   * Sort order in the response.
   */
  orderBy?: SearchResourcesRequestOrderBy | null
}


export interface SearchResourcesResponse {
  /**
   * Top resources found.
   */
  resources: Resource[]
  /**
   * If this string is empty, it means there are no more pages available.
   */
  nextPageToken: string
}


