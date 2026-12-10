// This file was automatically generated. DO NOT EDIT.
// If you have any remark or suggestion do not hesitate to open an issue.
import randomName from '@scaleway/random-name'
import { isJSONObject, marshalBlobToScwFile, marshalDecimal, marshalMoney, marshalScwFile, marshalTimeSeries, resolveOneOf, unmarshalArrayOfObject, unmarshalDate, unmarshalDecimal, unmarshalMapOfObject, unmarshalMoney, unmarshalScwFile, unmarshalServiceInfo, unmarshalTimeSeries, unmarshalTimeSeriesPoint } from '@scaleway/sdk-client'
import type { Zone as ScwZone, Region as ScwRegion, DefaultValues } from '@scaleway/sdk-client'
import type {
  BrmServerInfo,
  IamSSHKeyInfo,
  ObsDatasourceInfo,
  ObsExporterInfo,
  ServerlessContainersContainerInfo,
  ServerlessFunctionsFunctionInfo,
  ServerlessSqldbBackupInfo,
  VpcPrivateNetworkInfo,
  WoflDefinitionInfo,
  WoflRunInfo,
  Resource,
  SearchResourcesResponse,
} from './types.gen.js'

const unmarshalBrmServerInfo = (data: unknown): BrmServerInfo => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'BrmServerInfo' failed as data isn't a dictionary.`,
    )
  }

  return {
    ip: data.ip,
  } as BrmServerInfo
}

const unmarshalIamSSHKeyInfo = (data: unknown): IamSSHKeyInfo => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'IamSSHKeyInfo' failed as data isn't a dictionary.`,
    )
  }

  return {
    fingerprint: data.fingerprint,
  } as IamSSHKeyInfo
}

const unmarshalObsDatasourceInfo = (data: unknown): ObsDatasourceInfo => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'ObsDatasourceInfo' failed as data isn't a dictionary.`,
    )
  }

  return {
    type: data.type,
  } as ObsDatasourceInfo
}

const unmarshalObsExporterInfo = (data: unknown): ObsExporterInfo => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'ObsExporterInfo' failed as data isn't a dictionary.`,
    )
  }

  return {
    destinationType: data.destination_type,
  } as ObsExporterInfo
}

const unmarshalServerlessContainersContainerInfo = (data: unknown): ServerlessContainersContainerInfo => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'ServerlessContainersContainerInfo' failed as data isn't a dictionary.`,
    )
  }

  return {
    namespaceId: data.namespace_id,
  } as ServerlessContainersContainerInfo
}

const unmarshalServerlessFunctionsFunctionInfo = (data: unknown): ServerlessFunctionsFunctionInfo => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'ServerlessFunctionsFunctionInfo' failed as data isn't a dictionary.`,
    )
  }

  return {
    namespaceId: data.namespace_id,
  } as ServerlessFunctionsFunctionInfo
}

const unmarshalServerlessSqldbBackupInfo = (data: unknown): ServerlessSqldbBackupInfo => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'ServerlessSqldbBackupInfo' failed as data isn't a dictionary.`,
    )
  }

  return {
    databaseId: data.database_id,
  } as ServerlessSqldbBackupInfo
}

const unmarshalVpcPrivateNetworkInfo = (data: unknown): VpcPrivateNetworkInfo => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'VpcPrivateNetworkInfo' failed as data isn't a dictionary.`,
    )
  }

  return {
    vpcId: data.vpc_id,
  } as VpcPrivateNetworkInfo
}

const unmarshalWoflDefinitionInfo = (data: unknown): WoflDefinitionInfo => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'WoflDefinitionInfo' failed as data isn't a dictionary.`,
    )
  }

  return {
    workflowId: data.workflow_id,
  } as WoflDefinitionInfo
}

const unmarshalWoflRunInfo = (data: unknown): WoflRunInfo => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'WoflRunInfo' failed as data isn't a dictionary.`,
    )
  }

  return {
    workflowId: data.workflow_id,
  } as WoflRunInfo
}

const unmarshalResource = (data: unknown): Resource => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'Resource' failed as data isn't a dictionary.`,
    )
  }

  return {
    baremetalServerInfo: data.baremetal_server_info ? unmarshalBrmServerInfo(data.baremetal_server_info) : null,
    createdAt: unmarshalDate(data.created_at) ?? null,
    global: data.global ?? null,
    iamSshKeyInfo: data.iam_ssh_key_info ? unmarshalIamSSHKeyInfo(data.iam_ssh_key_info) : null,
    id: data.id,
    name: data.name ?? null,
    obsDatasourceInfo: data.obs_datasource_info ? unmarshalObsDatasourceInfo(data.obs_datasource_info) : null,
    obsExporterInfo: data.obs_exporter_info ? unmarshalObsExporterInfo(data.obs_exporter_info) : null,
    organizationId: data.organization_id,
    projectId: data.project_id ?? null,
    region: data.region ?? null,
    serverlessContainersContainerInfo: data.serverless_containers_container_info ? unmarshalServerlessContainersContainerInfo(data.serverless_containers_container_info) : null,
    serverlessFunctionsFunctionInfo: data.serverless_functions_function_info ? unmarshalServerlessFunctionsFunctionInfo(data.serverless_functions_function_info) : null,
    serverlessSqldbBackupInfo: data.serverless_sqldb_backup_info ? unmarshalServerlessSqldbBackupInfo(data.serverless_sqldb_backup_info) : null,
    type: data.type,
    updatedAt: unmarshalDate(data.updated_at) ?? null,
    vpcPrivateNetworkInfo: data.vpc_private_network_info ? unmarshalVpcPrivateNetworkInfo(data.vpc_private_network_info) : null,
    woflDefinitionInfo: data.wofl_definition_info ? unmarshalWoflDefinitionInfo(data.wofl_definition_info) : null,
    woflRunInfo: data.wofl_run_info ? unmarshalWoflRunInfo(data.wofl_run_info) : null,
    zone: data.zone ?? null,
  } as Resource
}

export const unmarshalSearchResourcesResponse = (data: unknown): SearchResourcesResponse => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'SearchResourcesResponse' failed as data isn't a dictionary.`,
    )
  }

  return {
    nextPageToken: data.next_page_token,
    resources: unmarshalArrayOfObject(data.resources, unmarshalResource),
  } as SearchResourcesResponse
}
