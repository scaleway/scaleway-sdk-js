// This file was automatically generated. DO NOT EDIT.
// If you have any remark or suggestion do not hesitate to open an issue.
import randomName from '@scaleway/random-name'
import { isJSONObject, marshalBlobToScwFile, marshalDecimal, marshalMoney, marshalScwFile, marshalTimeSeries, resolveOneOf, unmarshalArrayOfObject, unmarshalDate, unmarshalDecimal, unmarshalMapOfObject, unmarshalMoney, unmarshalScwFile, unmarshalServiceInfo, unmarshalTimeSeries, unmarshalTimeSeriesPoint } from '@scaleway/sdk-client'
import type { Zone as ScwZone, Region as ScwRegion, DefaultValues } from '@scaleway/sdk-client'
import type {
  CustomAlertRule,
  ExportJobS3,
  ExportJobStatus,
  ExportJob,
  AlertRule,
  DisableAlertRulesResponse,
  DisableCustomAlertRulesResponse,
  EnableAlertRulesResponse,
  EnableCustomAlertRulesResponse,
  AccountContractSignatureInfoAccountContractInfo,
  AccountContractSignatureInfo,
  AccountFolderInfo,
  AccountOrganizationInfo,
  AccountProjectInfo,
  AccountUserInfo,
  AnnotationsBindingInfo,
  AnnotationsValueInfo,
  AppleSiliconRunnerInfo,
  AppleSiliconServerInfo,
  AuditTrailAlertRuleInfo,
  AuditTrailCustomAlertRuleInfo,
  AuditTrailExportJobInfo,
  BaremetalServerInfo,
  BaremetalSettingInfo,
  EdgeServicesBackendStageInfo,
  EdgeServicesCacheStageInfo,
  EdgeServicesDNSStageInfo,
  EdgeServicesPipelineInfo,
  EdgeServicesPlanInfo,
  EdgeServicesRouteRulesInfo,
  EdgeServicesRouteStageInfo,
  EdgeServicesTLSStageInfo,
  EdgeServicesVPCEndpointInfo,
  EdgeServicesWAFStageInfo,
  InstancePrivateNetworkInterfaceInfo,
  InstanceServerInfo,
  IpamIpInfo,
  KafkaClusterInfo,
  KeyManagerKeyInfo,
  KubernetesACLInfo,
  KubernetesClusterInfo,
  KubernetesNodeInfo,
  KubernetesPoolInfo,
  LoadBalancerAclInfo,
  LoadBalancerBackendInfo,
  LoadBalancerCertificateInfo,
  LoadBalancerFrontendInfo,
  LoadBalancerIpInfo,
  LoadBalancerLbInfo,
  LoadBalancerRouteInfo,
  ObservabilityAlertRuleInfo,
  ObservabilityContactPointInfo,
  SecretManagerSecretInfo,
  SecretManagerSecretVersionInfo,
  ServerlessContainersContainerInfo,
  ServerlessContainersDomainInfo,
  ServerlessContainersNamespaceInfo,
  ServerlessContainersTriggerInfo,
  ServerlessFunctionsCronInfo,
  ServerlessFunctionsDomainInfo,
  ServerlessFunctionsFunctionInfo,
  ServerlessFunctionsNamespaceInfo,
  ServerlessFunctionsTriggerInfo,
  ServerlessJobsJobDefinitionInfo,
  ServerlessJobsJobRunInfo,
  ServerlessJobsSecretInfo,
  ServerlessJobsTriggerInfo,
  VpcConnectorInfo,
  VpcGwGatewayInfo,
  VpcGwGatewayNetworkInfo,
  VpcIngressRuleInfo,
  VpcPrivateNetworkInfo,
  VpcRouteInfo,
  VpcSubnetInfo,
  WoflWorkflowDefinitionInfo,
  WoflWorkflowRunInfo,
  WoflWorkflowVersionInfo,
  EventPrincipal,
  Resource,
  Event,
  EventsOverview,
  ListAlertRulesResponse,
  AuthenticationEvent,
  ListAuthenticationEventsResponse,
  SystemEvent,
  ListCombinedEventsResponseCombinedEvent,
  ListCombinedEventsResponse,
  ListCustomAlertRulesResponse,
  ListEventsResponse,
  ListExportJobsResponse,
  ProductService,
  Product,
  ListProductsResponse,
  ListSystemEventsResponse,
  CustomAlertRuleFieldIntOperators,
  CustomAlertRuleFieldStringOperators,
  CustomAlertRuleField,
  RetrieveAvailableFieldsForCustomAlertRulesResponse,
  SetEnabledAlertRulesResponse,
  SetEnabledCustomAlertRulesResponse,
  TestCustomAlertRuleResponse,
  TrailCockpit,
  Trail,
  CreateCustomAlertRuleRequest,
  CreateExportJobRequest,
  DisableAlertRulesRequest,
  DisableCustomAlertRulesRequest,
  EnableAlertRulesRequest,
  EnableCustomAlertRulesRequest,
  SetEnabledAlertRulesRequest,
  SetEnabledCustomAlertRulesRequest,
  TestCustomAlertRuleRequest,
  UpdateCustomAlertRuleRequest,
  UpdateTrailRequest,
} from './types.gen.js'

export const unmarshalCustomAlertRule = (data: unknown): CustomAlertRule => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'CustomAlertRule' failed as data isn't a dictionary.`,
    )
  }

  return {
    createdAt: unmarshalDate(data.created_at) ?? null,
    description: data.description ?? null,
    evaluationWindow: data.evaluation_window ?? null,
    id: data.id,
    name: data.name,
    occurrences: data.occurrences,
    query: data.query,
    region: data.region,
    severity: data.severity,
    srn: data.srn,
    status: data.status,
    updatedAt: unmarshalDate(data.updated_at) ?? null,
  } as CustomAlertRule
}

const unmarshalExportJobS3 = (data: unknown): ExportJobS3 => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'ExportJobS3' failed as data isn't a dictionary.`,
    )
  }

  return {
    bucket: data.bucket,
    prefix: data.prefix ?? null,
    projectId: data.project_id ?? null,
    region: data.region,
  } as ExportJobS3
}

const unmarshalExportJobStatus = (data: unknown): ExportJobStatus => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'ExportJobStatus' failed as data isn't a dictionary.`,
    )
  }

  return {
    code: data.code,
    message: data.message ?? null,
  } as ExportJobStatus
}

export const unmarshalExportJob = (data: unknown): ExportJob => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'ExportJob' failed as data isn't a dictionary.`,
    )
  }

  return {
    createdAt: unmarshalDate(data.created_at) ?? null,
    id: data.id,
    lastRunAt: unmarshalDate(data.last_run_at) ?? null,
    lastStatus: data.last_status ? unmarshalExportJobStatus(data.last_status) : null,
    name: data.name,
    organizationId: data.organization_id,
    region: data.region,
    s3: data.s3 ? unmarshalExportJobS3(data.s3) : null,
    srn: data.srn,
    tags: data.tags,
  } as ExportJob
}

const unmarshalAlertRule = (data: unknown): AlertRule => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'AlertRule' failed as data isn't a dictionary.`,
    )
  }

  return {
    description: data.description,
    id: data.id,
    name: data.name,
    region: data.region,
    srn: data.srn,
    status: data.status,
  } as AlertRule
}

export const unmarshalDisableAlertRulesResponse = (data: unknown): DisableAlertRulesResponse => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'DisableAlertRulesResponse' failed as data isn't a dictionary.`,
    )
  }

  return {
    alertRules: unmarshalArrayOfObject(data.alert_rules, unmarshalAlertRule),
  } as DisableAlertRulesResponse
}

export const unmarshalDisableCustomAlertRulesResponse = (data: unknown): DisableCustomAlertRulesResponse => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'DisableCustomAlertRulesResponse' failed as data isn't a dictionary.`,
    )
  }

  return {
    customAlertRules: unmarshalArrayOfObject(data.custom_alert_rules, unmarshalCustomAlertRule),
  } as DisableCustomAlertRulesResponse
}

export const unmarshalEnableAlertRulesResponse = (data: unknown): EnableAlertRulesResponse => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'EnableAlertRulesResponse' failed as data isn't a dictionary.`,
    )
  }

  return {
    alertRules: unmarshalArrayOfObject(data.alert_rules, unmarshalAlertRule),
  } as EnableAlertRulesResponse
}

export const unmarshalEnableCustomAlertRulesResponse = (data: unknown): EnableCustomAlertRulesResponse => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'EnableCustomAlertRulesResponse' failed as data isn't a dictionary.`,
    )
  }

  return {
    customAlertRules: unmarshalArrayOfObject(data.custom_alert_rules, unmarshalCustomAlertRule),
  } as EnableCustomAlertRulesResponse
}

const unmarshalAccountContractSignatureInfoAccountContractInfo = (data: unknown): AccountContractSignatureInfoAccountContractInfo => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'AccountContractSignatureInfoAccountContractInfo' failed as data isn't a dictionary.`,
    )
  }

  return {
    createdAt: unmarshalDate(data.created_at) ?? null,
    id: data.id,
    name: data.name,
    type: data.type,
    updatedAt: unmarshalDate(data.updated_at) ?? null,
    version: data.version,
  } as AccountContractSignatureInfoAccountContractInfo
}

const unmarshalAccountContractSignatureInfo = (data: unknown): AccountContractSignatureInfo => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'AccountContractSignatureInfo' failed as data isn't a dictionary.`,
    )
  }

  return {
    contract: data.contract ? unmarshalAccountContractSignatureInfoAccountContractInfo(data.contract) : null,
    expiresAt: unmarshalDate(data.expires_at) ?? null,
    signedAt: unmarshalDate(data.signed_at) ?? null,
    signedByAccountRootUserId: data.signed_by_account_root_user_id,
  } as AccountContractSignatureInfo
}

const unmarshalAccountFolderInfo = (data: unknown): AccountFolderInfo => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'AccountFolderInfo' failed as data isn't a dictionary.`,
    )
  }

  return {
  } as AccountFolderInfo
}

const unmarshalAccountOrganizationInfo = (data: unknown): AccountOrganizationInfo => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'AccountOrganizationInfo' failed as data isn't a dictionary.`,
    )
  }

  return {
  } as AccountOrganizationInfo
}

const unmarshalAccountProjectInfo = (data: unknown): AccountProjectInfo => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'AccountProjectInfo' failed as data isn't a dictionary.`,
    )
  }

  return {
    description: data.description,
  } as AccountProjectInfo
}

const unmarshalAccountUserInfo = (data: unknown): AccountUserInfo => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'AccountUserInfo' failed as data isn't a dictionary.`,
    )
  }

  return {
    email: data.email,
    phoneNumber: data.phone_number ?? null,
  } as AccountUserInfo
}

const unmarshalAnnotationsBindingInfo = (data: unknown): AnnotationsBindingInfo => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'AnnotationsBindingInfo' failed as data isn't a dictionary.`,
    )
  }

  return {
    keyId: data.key_id,
    keyName: data.key_name,
    targetSrn: data.target_srn,
    valueId: data.value_id,
    valueName: data.value_name,
  } as AnnotationsBindingInfo
}

const unmarshalAnnotationsValueInfo = (data: unknown): AnnotationsValueInfo => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'AnnotationsValueInfo' failed as data isn't a dictionary.`,
    )
  }

  return {
    keyId: data.key_id,
    keyName: data.key_name,
  } as AnnotationsValueInfo
}

const unmarshalAppleSiliconRunnerInfo = (data: unknown): AppleSiliconRunnerInfo => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'AppleSiliconRunnerInfo' failed as data isn't a dictionary.`,
    )
  }

  return {
    id: data.id,
    name: data.name,
  } as AppleSiliconRunnerInfo
}

const unmarshalAppleSiliconServerInfo = (data: unknown): AppleSiliconServerInfo => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'AppleSiliconServerInfo' failed as data isn't a dictionary.`,
    )
  }

  return {
    id: data.id,
    name: data.name,
  } as AppleSiliconServerInfo
}

const unmarshalAuditTrailAlertRuleInfo = (data: unknown): AuditTrailAlertRuleInfo => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'AuditTrailAlertRuleInfo' failed as data isn't a dictionary.`,
    )
  }

  return {
  } as AuditTrailAlertRuleInfo
}

const unmarshalAuditTrailCustomAlertRuleInfo = (data: unknown): AuditTrailCustomAlertRuleInfo => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'AuditTrailCustomAlertRuleInfo' failed as data isn't a dictionary.`,
    )
  }

  return {
  } as AuditTrailCustomAlertRuleInfo
}

const unmarshalAuditTrailExportJobInfo = (data: unknown): AuditTrailExportJobInfo => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'AuditTrailExportJobInfo' failed as data isn't a dictionary.`,
    )
  }

  return {
  } as AuditTrailExportJobInfo
}

const unmarshalBaremetalServerInfo = (data: unknown): BaremetalServerInfo => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'BaremetalServerInfo' failed as data isn't a dictionary.`,
    )
  }

  return {
    description: data.description,
    tags: data.tags,
  } as BaremetalServerInfo
}

const unmarshalBaremetalSettingInfo = (data: unknown): BaremetalSettingInfo => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'BaremetalSettingInfo' failed as data isn't a dictionary.`,
    )
  }

  return {
    type: data.type,
  } as BaremetalSettingInfo
}

const unmarshalEdgeServicesBackendStageInfo = (data: unknown): EdgeServicesBackendStageInfo => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'EdgeServicesBackendStageInfo' failed as data isn't a dictionary.`,
    )
  }

  return {
    pipelineId: data.pipeline_id ?? null,
  } as EdgeServicesBackendStageInfo
}

const unmarshalEdgeServicesCacheStageInfo = (data: unknown): EdgeServicesCacheStageInfo => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'EdgeServicesCacheStageInfo' failed as data isn't a dictionary.`,
    )
  }

  return {
    pipelineId: data.pipeline_id ?? null,
  } as EdgeServicesCacheStageInfo
}

const unmarshalEdgeServicesDNSStageInfo = (data: unknown): EdgeServicesDNSStageInfo => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'EdgeServicesDNSStageInfo' failed as data isn't a dictionary.`,
    )
  }

  return {
    pipelineId: data.pipeline_id ?? null,
  } as EdgeServicesDNSStageInfo
}

const unmarshalEdgeServicesPipelineInfo = (data: unknown): EdgeServicesPipelineInfo => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'EdgeServicesPipelineInfo' failed as data isn't a dictionary.`,
    )
  }

  return {
    name: data.name,
  } as EdgeServicesPipelineInfo
}

const unmarshalEdgeServicesPlanInfo = (data: unknown): EdgeServicesPlanInfo => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'EdgeServicesPlanInfo' failed as data isn't a dictionary.`,
    )
  }

  return {
  } as EdgeServicesPlanInfo
}

const unmarshalEdgeServicesRouteRulesInfo = (data: unknown): EdgeServicesRouteRulesInfo => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'EdgeServicesRouteRulesInfo' failed as data isn't a dictionary.`,
    )
  }

  return {
    routeStageId: data.route_stage_id,
  } as EdgeServicesRouteRulesInfo
}

const unmarshalEdgeServicesRouteStageInfo = (data: unknown): EdgeServicesRouteStageInfo => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'EdgeServicesRouteStageInfo' failed as data isn't a dictionary.`,
    )
  }

  return {
    pipelineId: data.pipeline_id ?? null,
  } as EdgeServicesRouteStageInfo
}

const unmarshalEdgeServicesTLSStageInfo = (data: unknown): EdgeServicesTLSStageInfo => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'EdgeServicesTLSStageInfo' failed as data isn't a dictionary.`,
    )
  }

  return {
    pipelineId: data.pipeline_id ?? null,
  } as EdgeServicesTLSStageInfo
}

const unmarshalEdgeServicesVPCEndpointInfo = (data: unknown): EdgeServicesVPCEndpointInfo => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'EdgeServicesVPCEndpointInfo' failed as data isn't a dictionary.`,
    )
  }

  return {
    privateNetworkId: data.private_network_id,
  } as EdgeServicesVPCEndpointInfo
}

const unmarshalEdgeServicesWAFStageInfo = (data: unknown): EdgeServicesWAFStageInfo => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'EdgeServicesWAFStageInfo' failed as data isn't a dictionary.`,
    )
  }

  return {
    pipelineId: data.pipeline_id ?? null,
  } as EdgeServicesWAFStageInfo
}

const unmarshalInstancePrivateNetworkInterfaceInfo = (data: unknown): InstancePrivateNetworkInterfaceInfo => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'InstancePrivateNetworkInterfaceInfo' failed as data isn't a dictionary.`,
    )
  }

  return {
    privateNetworkId: data.private_network_id,
    securityGroupId: data.security_group_id ?? null,
    serverId: data.server_id ?? null,
  } as InstancePrivateNetworkInterfaceInfo
}

const unmarshalInstanceServerInfo = (data: unknown): InstanceServerInfo => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'InstanceServerInfo' failed as data isn't a dictionary.`,
    )
  }

  return {
    name: data.name,
  } as InstanceServerInfo
}

const unmarshalIpamIpInfo = (data: unknown): IpamIpInfo => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'IpamIpInfo' failed as data isn't a dictionary.`,
    )
  }

  return {
    address: data.address,
  } as IpamIpInfo
}

const unmarshalKafkaClusterInfo = (data: unknown): KafkaClusterInfo => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'KafkaClusterInfo' failed as data isn't a dictionary.`,
    )
  }

  return {
    endpoint: data.endpoint,
    pnId: data.pn_id,
    tags: data.tags,
    version: data.version,
  } as KafkaClusterInfo
}

const unmarshalKeyManagerKeyInfo = (data: unknown): KeyManagerKeyInfo => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'KeyManagerKeyInfo' failed as data isn't a dictionary.`,
    )
  }

  return {
  } as KeyManagerKeyInfo
}

const unmarshalKubernetesACLInfo = (data: unknown): KubernetesACLInfo => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'KubernetesACLInfo' failed as data isn't a dictionary.`,
    )
  }

  return {
  } as KubernetesACLInfo
}

const unmarshalKubernetesClusterInfo = (data: unknown): KubernetesClusterInfo => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'KubernetesClusterInfo' failed as data isn't a dictionary.`,
    )
  }

  return {
  } as KubernetesClusterInfo
}

const unmarshalKubernetesNodeInfo = (data: unknown): KubernetesNodeInfo => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'KubernetesNodeInfo' failed as data isn't a dictionary.`,
    )
  }

  return {
    id: data.id,
    name: data.name,
  } as KubernetesNodeInfo
}

const unmarshalKubernetesPoolInfo = (data: unknown): KubernetesPoolInfo => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'KubernetesPoolInfo' failed as data isn't a dictionary.`,
    )
  }

  return {
    id: data.id,
    name: data.name,
  } as KubernetesPoolInfo
}

const unmarshalLoadBalancerAclInfo = (data: unknown): LoadBalancerAclInfo => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'LoadBalancerAclInfo' failed as data isn't a dictionary.`,
    )
  }

  return {
    frontendId: data.frontend_id,
  } as LoadBalancerAclInfo
}

const unmarshalLoadBalancerBackendInfo = (data: unknown): LoadBalancerBackendInfo => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'LoadBalancerBackendInfo' failed as data isn't a dictionary.`,
    )
  }

  return {
    lbId: data.lb_id,
    name: data.name,
  } as LoadBalancerBackendInfo
}

const unmarshalLoadBalancerCertificateInfo = (data: unknown): LoadBalancerCertificateInfo => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'LoadBalancerCertificateInfo' failed as data isn't a dictionary.`,
    )
  }

  return {
    lbId: data.lb_id,
    name: data.name,
  } as LoadBalancerCertificateInfo
}

const unmarshalLoadBalancerFrontendInfo = (data: unknown): LoadBalancerFrontendInfo => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'LoadBalancerFrontendInfo' failed as data isn't a dictionary.`,
    )
  }

  return {
    lbId: data.lb_id,
    name: data.name,
  } as LoadBalancerFrontendInfo
}

const unmarshalLoadBalancerIpInfo = (data: unknown): LoadBalancerIpInfo => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'LoadBalancerIpInfo' failed as data isn't a dictionary.`,
    )
  }

  return {
    ipAddress: data.ip_address,
    lbId: data.lb_id ?? null,
  } as LoadBalancerIpInfo
}

const unmarshalLoadBalancerLbInfo = (data: unknown): LoadBalancerLbInfo => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'LoadBalancerLbInfo' failed as data isn't a dictionary.`,
    )
  }

  return {
    name: data.name,
  } as LoadBalancerLbInfo
}

const unmarshalLoadBalancerRouteInfo = (data: unknown): LoadBalancerRouteInfo => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'LoadBalancerRouteInfo' failed as data isn't a dictionary.`,
    )
  }

  return {
    backendId: data.backend_id,
    frontendId: data.frontend_id,
  } as LoadBalancerRouteInfo
}

const unmarshalObservabilityAlertRuleInfo = (data: unknown): ObservabilityAlertRuleInfo => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'ObservabilityAlertRuleInfo' failed as data isn't a dictionary.`,
    )
  }

  return {
    ruleIds: data.rule_ids,
  } as ObservabilityAlertRuleInfo
}

const unmarshalObservabilityContactPointInfo = (data: unknown): ObservabilityContactPointInfo => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'ObservabilityContactPointInfo' failed as data isn't a dictionary.`,
    )
  }

  return {
    email: data.email,
  } as ObservabilityContactPointInfo
}

const unmarshalSecretManagerSecretInfo = (data: unknown): SecretManagerSecretInfo => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'SecretManagerSecretInfo' failed as data isn't a dictionary.`,
    )
  }

  return {
    keyId: data.key_id ?? null,
    path: data.path,
  } as SecretManagerSecretInfo
}

const unmarshalSecretManagerSecretVersionInfo = (data: unknown): SecretManagerSecretVersionInfo => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'SecretManagerSecretVersionInfo' failed as data isn't a dictionary.`,
    )
  }

  return {
    revision: data.revision,
  } as SecretManagerSecretVersionInfo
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

const unmarshalServerlessContainersDomainInfo = (data: unknown): ServerlessContainersDomainInfo => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'ServerlessContainersDomainInfo' failed as data isn't a dictionary.`,
    )
  }

  return {
    containerId: data.container_id,
  } as ServerlessContainersDomainInfo
}

const unmarshalServerlessContainersNamespaceInfo = (data: unknown): ServerlessContainersNamespaceInfo => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'ServerlessContainersNamespaceInfo' failed as data isn't a dictionary.`,
    )
  }

  return {
  } as ServerlessContainersNamespaceInfo
}

const unmarshalServerlessContainersTriggerInfo = (data: unknown): ServerlessContainersTriggerInfo => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'ServerlessContainersTriggerInfo' failed as data isn't a dictionary.`,
    )
  }

  return {
    containerId: data.container_id,
    sourceType: data.source_type,
  } as ServerlessContainersTriggerInfo
}

const unmarshalServerlessFunctionsCronInfo = (data: unknown): ServerlessFunctionsCronInfo => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'ServerlessFunctionsCronInfo' failed as data isn't a dictionary.`,
    )
  }

  return {
    functionId: data.function_id,
  } as ServerlessFunctionsCronInfo
}

const unmarshalServerlessFunctionsDomainInfo = (data: unknown): ServerlessFunctionsDomainInfo => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'ServerlessFunctionsDomainInfo' failed as data isn't a dictionary.`,
    )
  }

  return {
    functionId: data.function_id,
  } as ServerlessFunctionsDomainInfo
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

const unmarshalServerlessFunctionsNamespaceInfo = (data: unknown): ServerlessFunctionsNamespaceInfo => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'ServerlessFunctionsNamespaceInfo' failed as data isn't a dictionary.`,
    )
  }

  return {
  } as ServerlessFunctionsNamespaceInfo
}

const unmarshalServerlessFunctionsTriggerInfo = (data: unknown): ServerlessFunctionsTriggerInfo => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'ServerlessFunctionsTriggerInfo' failed as data isn't a dictionary.`,
    )
  }

  return {
    functionId: data.function_id,
    inputType: data.input_type,
  } as ServerlessFunctionsTriggerInfo
}

const unmarshalServerlessJobsJobDefinitionInfo = (data: unknown): ServerlessJobsJobDefinitionInfo => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'ServerlessJobsJobDefinitionInfo' failed as data isn't a dictionary.`,
    )
  }

  return {
  } as ServerlessJobsJobDefinitionInfo
}

const unmarshalServerlessJobsJobRunInfo = (data: unknown): ServerlessJobsJobRunInfo => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'ServerlessJobsJobRunInfo' failed as data isn't a dictionary.`,
    )
  }

  return {
    jobDefinitionId: data.job_definition_id,
  } as ServerlessJobsJobRunInfo
}

const unmarshalServerlessJobsSecretInfo = (data: unknown): ServerlessJobsSecretInfo => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'ServerlessJobsSecretInfo' failed as data isn't a dictionary.`,
    )
  }

  return {
    jobDefinitionId: data.job_definition_id,
  } as ServerlessJobsSecretInfo
}

const unmarshalServerlessJobsTriggerInfo = (data: unknown): ServerlessJobsTriggerInfo => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'ServerlessJobsTriggerInfo' failed as data isn't a dictionary.`,
    )
  }

  return {
    jobDefinitionId: data.job_definition_id,
    sourceType: data.source_type,
  } as ServerlessJobsTriggerInfo
}

const unmarshalVpcConnectorInfo = (data: unknown): VpcConnectorInfo => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'VpcConnectorInfo' failed as data isn't a dictionary.`,
    )
  }

  return {
    targetVpcId: data.target_vpc_id,
    vpcId: data.vpc_id,
  } as VpcConnectorInfo
}

const unmarshalVpcGwGatewayInfo = (data: unknown): VpcGwGatewayInfo => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'VpcGwGatewayInfo' failed as data isn't a dictionary.`,
    )
  }

  return {
    gatewayTypeId: data.gateway_type_id,
    publicIpId: data.public_ip_id ?? null,
    vpcId: data.vpc_id ?? null,
  } as VpcGwGatewayInfo
}

const unmarshalVpcGwGatewayNetworkInfo = (data: unknown): VpcGwGatewayNetworkInfo => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'VpcGwGatewayNetworkInfo' failed as data isn't a dictionary.`,
    )
  }

  return {
    address: data.address ?? null,
    gatewayId: data.gateway_id,
    pnId: data.pn_id,
  } as VpcGwGatewayNetworkInfo
}

const unmarshalVpcIngressRuleInfo = (data: unknown): VpcIngressRuleInfo => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'VpcIngressRuleInfo' failed as data isn't a dictionary.`,
    )
  }

  return {
    nexthopPrivateNetworkId: data.nexthop_private_network_id,
    nexthopResourceIp: data.nexthop_resource_ip,
    source: data.source,
    vpcId: data.vpc_id,
  } as VpcIngressRuleInfo
}

const unmarshalVpcPrivateNetworkInfo = (data: unknown): VpcPrivateNetworkInfo => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'VpcPrivateNetworkInfo' failed as data isn't a dictionary.`,
    )
  }

  return {
    pushDefaultRoute: data.push_default_route,
    vpcId: data.vpc_id,
  } as VpcPrivateNetworkInfo
}

const unmarshalVpcRouteInfo = (data: unknown): VpcRouteInfo => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'VpcRouteInfo' failed as data isn't a dictionary.`,
    )
  }

  return {
    destination: data.destination,
    nexthopPrivateNetworkKey: data.nexthop_private_network_key ?? null,
    nexthopResourceKey: data.nexthop_resource_key ?? null,
    vpcId: data.vpc_id,
  } as VpcRouteInfo
}

const unmarshalVpcSubnetInfo = (data: unknown): VpcSubnetInfo => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'VpcSubnetInfo' failed as data isn't a dictionary.`,
    )
  }

  return {
    subnetCidr: data.subnet_cidr,
    vpcId: data.vpc_id,
  } as VpcSubnetInfo
}

const unmarshalWoflWorkflowDefinitionInfo = (data: unknown): WoflWorkflowDefinitionInfo => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'WoflWorkflowDefinitionInfo' failed as data isn't a dictionary.`,
    )
  }

  return {
    description: data.description ?? null,
    name: data.name,
  } as WoflWorkflowDefinitionInfo
}

const unmarshalWoflWorkflowRunInfo = (data: unknown): WoflWorkflowRunInfo => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'WoflWorkflowRunInfo' failed as data isn't a dictionary.`,
    )
  }

  return {
    status: data.status,
    workflowDefinitionId: data.workflow_definition_id,
    workflowDefinitionName: data.workflow_definition_name ?? null,
  } as WoflWorkflowRunInfo
}

const unmarshalWoflWorkflowVersionInfo = (data: unknown): WoflWorkflowVersionInfo => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'WoflWorkflowVersionInfo' failed as data isn't a dictionary.`,
    )
  }

  return {
    name: data.name,
    workflowDefinitionId: data.workflow_definition_id,
    workflowDefinitionName: data.workflow_definition_name ?? null,
  } as WoflWorkflowVersionInfo
}

const unmarshalEventPrincipal = (data: unknown): EventPrincipal => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'EventPrincipal' failed as data isn't a dictionary.`,
    )
  }

  return {
    id: data.id,
  } as EventPrincipal
}

export const unmarshalResource = (data: unknown): Resource => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'Resource' failed as data isn't a dictionary.`,
    )
  }

  return {
    accountContractSignatureInfo: data.account_contract_signature_info ? unmarshalAccountContractSignatureInfo(data.account_contract_signature_info) : null,
    accountFolderInfo: data.account_folder_info ? unmarshalAccountFolderInfo(data.account_folder_info) : null,
    accountOrganizationInfo: data.account_organization_info ? unmarshalAccountOrganizationInfo(data.account_organization_info) : null,
    accountProjectInfo: data.account_project_info ? unmarshalAccountProjectInfo(data.account_project_info) : null,
    accountUserInfo: data.account_user_info ? unmarshalAccountUserInfo(data.account_user_info) : null,
    action: data.action ? data.action : null,
    annotationsBindingInfo: data.annotations_binding_info ? unmarshalAnnotationsBindingInfo(data.annotations_binding_info) : null,
    annotationsValueInfo: data.annotations_value_info ? unmarshalAnnotationsValueInfo(data.annotations_value_info) : null,
    appleSiliconRunnerInfo: data.apple_silicon_runner_info ? unmarshalAppleSiliconRunnerInfo(data.apple_silicon_runner_info) : null,
    appleSiliconServerInfo: data.apple_silicon_server_info ? unmarshalAppleSiliconServerInfo(data.apple_silicon_server_info) : null,
    auditTrailAlertRuleInfo: data.audit_trail_alert_rule_info ? unmarshalAuditTrailAlertRuleInfo(data.audit_trail_alert_rule_info) : null,
    auditTrailCustomAlertRuleInfo: data.audit_trail_custom_alert_rule_info ? unmarshalAuditTrailCustomAlertRuleInfo(data.audit_trail_custom_alert_rule_info) : null,
    auditTrailExportJobInfo: data.audit_trail_export_job_info ? unmarshalAuditTrailExportJobInfo(data.audit_trail_export_job_info) : null,
    baremetalServerInfo: data.baremetal_server_info ? unmarshalBaremetalServerInfo(data.baremetal_server_info) : null,
    baremetalSettingInfo: data.baremetal_setting_info ? unmarshalBaremetalSettingInfo(data.baremetal_setting_info) : null,
    createdAt: unmarshalDate(data.created_at) ?? null,
    deletedAt: unmarshalDate(data.deleted_at) ?? null,
    edgeServicesBackendStageInfo: data.edge_services_backend_stage_info ? unmarshalEdgeServicesBackendStageInfo(data.edge_services_backend_stage_info) : null,
    edgeServicesCacheStageInfo: data.edge_services_cache_stage_info ? unmarshalEdgeServicesCacheStageInfo(data.edge_services_cache_stage_info) : null,
    edgeServicesDnsStageInfo: data.edge_services_dns_stage_info ? unmarshalEdgeServicesDNSStageInfo(data.edge_services_dns_stage_info) : null,
    edgeServicesPipelineInfo: data.edge_services_pipeline_info ? unmarshalEdgeServicesPipelineInfo(data.edge_services_pipeline_info) : null,
    edgeServicesPlanInfo: data.edge_services_plan_info ? unmarshalEdgeServicesPlanInfo(data.edge_services_plan_info) : null,
    edgeServicesRouteRulesInfo: data.edge_services_route_rules_info ? unmarshalEdgeServicesRouteRulesInfo(data.edge_services_route_rules_info) : null,
    edgeServicesRouteStageInfo: data.edge_services_route_stage_info ? unmarshalEdgeServicesRouteStageInfo(data.edge_services_route_stage_info) : null,
    edgeServicesTlsStageInfo: data.edge_services_tls_stage_info ? unmarshalEdgeServicesTLSStageInfo(data.edge_services_tls_stage_info) : null,
    edgeServicesVpcEndpointInfo: data.edge_services_vpc_endpoint_info ? unmarshalEdgeServicesVPCEndpointInfo(data.edge_services_vpc_endpoint_info) : null,
    edgeServicesWafStageInfo: data.edge_services_waf_stage_info ? unmarshalEdgeServicesWAFStageInfo(data.edge_services_waf_stage_info) : null,
    id: data.id,
    instancePrivateNetworkInterfaceInfo: data.instance_private_network_interface_info ? unmarshalInstancePrivateNetworkInterfaceInfo(data.instance_private_network_interface_info) : null,
    instanceServerInfo: data.instance_server_info ? unmarshalInstanceServerInfo(data.instance_server_info) : null,
    ipamIpInfo: data.ipam_ip_info ? unmarshalIpamIpInfo(data.ipam_ip_info) : null,
    kafkaClusterInfo: data.kafka_cluster_info ? unmarshalKafkaClusterInfo(data.kafka_cluster_info) : null,
    keyManagerKeyInfo: data.key_manager_key_info ? unmarshalKeyManagerKeyInfo(data.key_manager_key_info) : null,
    keymKeyInfo: data.keym_key_info ? unmarshalKeyManagerKeyInfo(data.keym_key_info) : null,
    kubeAclInfo: data.kube_acl_info ? unmarshalKubernetesACLInfo(data.kube_acl_info) : null,
    kubeClusterInfo: data.kube_cluster_info ? unmarshalKubernetesClusterInfo(data.kube_cluster_info) : null,
    kubeNodeInfo: data.kube_node_info ? unmarshalKubernetesNodeInfo(data.kube_node_info) : null,
    kubePoolInfo: data.kube_pool_info ? unmarshalKubernetesPoolInfo(data.kube_pool_info) : null,
    loadBalancerAclInfo: data.load_balancer_acl_info ? unmarshalLoadBalancerAclInfo(data.load_balancer_acl_info) : null,
    loadBalancerBackendInfo: data.load_balancer_backend_info ? unmarshalLoadBalancerBackendInfo(data.load_balancer_backend_info) : null,
    loadBalancerCertificateInfo: data.load_balancer_certificate_info ? unmarshalLoadBalancerCertificateInfo(data.load_balancer_certificate_info) : null,
    loadBalancerFrontendInfo: data.load_balancer_frontend_info ? unmarshalLoadBalancerFrontendInfo(data.load_balancer_frontend_info) : null,
    loadBalancerIpInfo: data.load_balancer_ip_info ? unmarshalLoadBalancerIpInfo(data.load_balancer_ip_info) : null,
    loadBalancerLbInfo: data.load_balancer_lb_info ? unmarshalLoadBalancerLbInfo(data.load_balancer_lb_info) : null,
    loadBalancerRouteInfo: data.load_balancer_route_info ? unmarshalLoadBalancerRouteInfo(data.load_balancer_route_info) : null,
    name: data.name ?? null,
    observabilityAlertRuleInfo: data.observability_alert_rule_info ? unmarshalObservabilityAlertRuleInfo(data.observability_alert_rule_info) : null,
    observabilityContactPointInfo: data.observability_contact_point_info ? unmarshalObservabilityContactPointInfo(data.observability_contact_point_info) : null,
    resourceSrn: data.resource_srn,
    resourceType: data.resource_type,
    secmSecretInfo: data.secm_secret_info ? unmarshalSecretManagerSecretInfo(data.secm_secret_info) : null,
    secmSecretVersionInfo: data.secm_secret_version_info ? unmarshalSecretManagerSecretVersionInfo(data.secm_secret_version_info) : null,
    secretManagerSecretInfo: data.secret_manager_secret_info ? unmarshalSecretManagerSecretInfo(data.secret_manager_secret_info) : null,
    secretManagerVersionInfo: data.secret_manager_version_info ? unmarshalSecretManagerSecretVersionInfo(data.secret_manager_version_info) : null,
    serverlessContainersContainerInfo: data.serverless_containers_container_info ? unmarshalServerlessContainersContainerInfo(data.serverless_containers_container_info) : null,
    serverlessContainersDomainInfo: data.serverless_containers_domain_info ? unmarshalServerlessContainersDomainInfo(data.serverless_containers_domain_info) : null,
    serverlessContainersNamespaceInfo: data.serverless_containers_namespace_info ? unmarshalServerlessContainersNamespaceInfo(data.serverless_containers_namespace_info) : null,
    serverlessContainersTriggerInfo: data.serverless_containers_trigger_info ? unmarshalServerlessContainersTriggerInfo(data.serverless_containers_trigger_info) : null,
    serverlessFunctionsCronInfo: data.serverless_functions_cron_info ? unmarshalServerlessFunctionsCronInfo(data.serverless_functions_cron_info) : null,
    serverlessFunctionsDomainInfo: data.serverless_functions_domain_info ? unmarshalServerlessFunctionsDomainInfo(data.serverless_functions_domain_info) : null,
    serverlessFunctionsFunctionInfo: data.serverless_functions_function_info ? unmarshalServerlessFunctionsFunctionInfo(data.serverless_functions_function_info) : null,
    serverlessFunctionsNamespaceInfo: data.serverless_functions_namespace_info ? unmarshalServerlessFunctionsNamespaceInfo(data.serverless_functions_namespace_info) : null,
    serverlessFunctionsTriggerInfo: data.serverless_functions_trigger_info ? unmarshalServerlessFunctionsTriggerInfo(data.serverless_functions_trigger_info) : null,
    serverlessJobsJobDefinitionInfo: data.serverless_jobs_job_definition_info ? unmarshalServerlessJobsJobDefinitionInfo(data.serverless_jobs_job_definition_info) : null,
    serverlessJobsJobRunInfo: data.serverless_jobs_job_run_info ? unmarshalServerlessJobsJobRunInfo(data.serverless_jobs_job_run_info) : null,
    serverlessJobsSecretInfo: data.serverless_jobs_secret_info ? unmarshalServerlessJobsSecretInfo(data.serverless_jobs_secret_info) : null,
    serverlessJobsTriggerInfo: data.serverless_jobs_trigger_info ? unmarshalServerlessJobsTriggerInfo(data.serverless_jobs_trigger_info) : null,
    type: data.type,
    updatedAt: unmarshalDate(data.updated_at) ?? null,
    vpcConnectorInfo: data.vpc_connector_info ? unmarshalVpcConnectorInfo(data.vpc_connector_info) : null,
    vpcGwGatewayInfo: data.vpc_gw_gateway_info ? unmarshalVpcGwGatewayInfo(data.vpc_gw_gateway_info) : null,
    vpcGwGatewayNetworkInfo: data.vpc_gw_gateway_network_info ? unmarshalVpcGwGatewayNetworkInfo(data.vpc_gw_gateway_network_info) : null,
    vpcIngressRuleInfo: data.vpc_ingress_rule_info ? unmarshalVpcIngressRuleInfo(data.vpc_ingress_rule_info) : null,
    vpcPrivateNetworkInfo: data.vpc_private_network_info ? unmarshalVpcPrivateNetworkInfo(data.vpc_private_network_info) : null,
    vpcRouteInfo: data.vpc_route_info ? unmarshalVpcRouteInfo(data.vpc_route_info) : null,
    vpcSubnetInfo: data.vpc_subnet_info ? unmarshalVpcSubnetInfo(data.vpc_subnet_info) : null,
    woflWorkflowDefinitionInfo: data.wofl_workflow_definition_info ? unmarshalWoflWorkflowDefinitionInfo(data.wofl_workflow_definition_info) : null,
    woflWorkflowRunInfo: data.wofl_workflow_run_info ? unmarshalWoflWorkflowRunInfo(data.wofl_workflow_run_info) : null,
    woflWorkflowVersionInfo: data.wofl_workflow_version_info ? unmarshalWoflWorkflowVersionInfo(data.wofl_workflow_version_info) : null,
  } as Resource
}

export const unmarshalEvent = (data: unknown): Event => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'Event' failed as data isn't a dictionary.`,
    )
  }

  return {
    id: data.id,
    locality: data.locality,
    methodName: data.method_name,
    organizationId: data.organization_id,
    principal: data.principal ? unmarshalEventPrincipal(data.principal) : null,
    productName: data.product_name,
    projectId: data.project_id ?? null,
    recordedAt: unmarshalDate(data.recorded_at) ?? null,
    requestBody: data.request_body ?? null,
    requestId: data.request_id,
    resources: unmarshalArrayOfObject(data.resources, unmarshalResource),
    serviceName: data.service_name,
    sourceIp: data.source_ip,
    statusCode: data.status_code,
    userAgent: data.user_agent ?? null,
  } as Event
}

export const unmarshalEventsOverview = (data: unknown): EventsOverview => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'EventsOverview' failed as data isn't a dictionary.`,
    )
  }

  return {
    lastEvents: unmarshalArrayOfObject(data.last_events, unmarshalEvent),
  } as EventsOverview
}

export const unmarshalListAlertRulesResponse = (data: unknown): ListAlertRulesResponse => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'ListAlertRulesResponse' failed as data isn't a dictionary.`,
    )
  }

  return {
    alertRules: unmarshalArrayOfObject(data.alert_rules, unmarshalAlertRule),
    totalCount: data.total_count,
  } as ListAlertRulesResponse
}

export const unmarshalAuthenticationEvent = (data: unknown): AuthenticationEvent => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'AuthenticationEvent' failed as data isn't a dictionary.`,
    )
  }

  return {
    countryCode: data.country_code ? data.country_code : null,
    failureReason: data.failure_reason ? data.failure_reason : null,
    id: data.id,
    method: data.method,
    mfaType: data.mfa_type ? data.mfa_type : null,
    organizationId: data.organization_id,
    origin: data.origin,
    recordedAt: unmarshalDate(data.recorded_at) ?? null,
    resources: unmarshalArrayOfObject(data.resources, unmarshalResource),
    result: data.result,
    sourceIp: data.source_ip,
    userAgent: data.user_agent ?? null,
  } as AuthenticationEvent
}

export const unmarshalListAuthenticationEventsResponse = (data: unknown): ListAuthenticationEventsResponse => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'ListAuthenticationEventsResponse' failed as data isn't a dictionary.`,
    )
  }

  return {
    events: unmarshalArrayOfObject(data.events, unmarshalAuthenticationEvent),
    nextPageToken: data.next_page_token ?? null,
  } as ListAuthenticationEventsResponse
}

export const unmarshalSystemEvent = (data: unknown): SystemEvent => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'SystemEvent' failed as data isn't a dictionary.`,
    )
  }

  return {
    id: data.id,
    kind: data.kind,
    locality: data.locality,
    organizationId: data.organization_id,
    productName: data.product_name,
    projectId: data.project_id ?? null,
    recordedAt: unmarshalDate(data.recorded_at) ?? null,
    resources: unmarshalArrayOfObject(data.resources, unmarshalResource),
    source: data.source,
    systemName: data.system_name,
  } as SystemEvent
}

const unmarshalListCombinedEventsResponseCombinedEvent = (data: unknown): ListCombinedEventsResponseCombinedEvent => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'ListCombinedEventsResponseCombinedEvent' failed as data isn't a dictionary.`,
    )
  }

  return {
    api: data.api ? unmarshalEvent(data.api) : null,
    auth: data.auth ? unmarshalAuthenticationEvent(data.auth) : null,
    system: data.system ? unmarshalSystemEvent(data.system) : null,
  } as ListCombinedEventsResponseCombinedEvent
}

export const unmarshalListCombinedEventsResponse = (data: unknown): ListCombinedEventsResponse => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'ListCombinedEventsResponse' failed as data isn't a dictionary.`,
    )
  }

  return {
    events: unmarshalArrayOfObject(data.events, unmarshalListCombinedEventsResponseCombinedEvent),
    nextPageToken: data.next_page_token ?? null,
  } as ListCombinedEventsResponse
}

export const unmarshalListCustomAlertRulesResponse = (data: unknown): ListCustomAlertRulesResponse => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'ListCustomAlertRulesResponse' failed as data isn't a dictionary.`,
    )
  }

  return {
    customAlertRules: unmarshalArrayOfObject(data.custom_alert_rules, unmarshalCustomAlertRule),
    totalCount: data.total_count,
  } as ListCustomAlertRulesResponse
}

export const unmarshalListEventsResponse = (data: unknown): ListEventsResponse => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'ListEventsResponse' failed as data isn't a dictionary.`,
    )
  }

  return {
    events: unmarshalArrayOfObject(data.events, unmarshalEvent),
    nextPageToken: data.next_page_token ?? null,
  } as ListEventsResponse
}

export const unmarshalListExportJobsResponse = (data: unknown): ListExportJobsResponse => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'ListExportJobsResponse' failed as data isn't a dictionary.`,
    )
  }

  return {
    exportJobs: unmarshalArrayOfObject(data.export_jobs, unmarshalExportJob),
    totalCount: data.total_count,
  } as ListExportJobsResponse
}

const unmarshalProductService = (data: unknown): ProductService => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'ProductService' failed as data isn't a dictionary.`,
    )
  }

  return {
    methods: data.methods,
    name: data.name,
  } as ProductService
}

const unmarshalProduct = (data: unknown): Product => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'Product' failed as data isn't a dictionary.`,
    )
  }

  return {
    name: data.name,
    services: unmarshalArrayOfObject(data.services, unmarshalProductService),
    title: data.title,
  } as Product
}

export const unmarshalListProductsResponse = (data: unknown): ListProductsResponse => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'ListProductsResponse' failed as data isn't a dictionary.`,
    )
  }

  return {
    products: unmarshalArrayOfObject(data.products, unmarshalProduct),
    totalCount: data.total_count,
  } as ListProductsResponse
}

export const unmarshalListSystemEventsResponse = (data: unknown): ListSystemEventsResponse => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'ListSystemEventsResponse' failed as data isn't a dictionary.`,
    )
  }

  return {
    events: unmarshalArrayOfObject(data.events, unmarshalSystemEvent),
    nextPageToken: data.next_page_token ?? null,
  } as ListSystemEventsResponse
}

const unmarshalCustomAlertRuleFieldIntOperators = (data: unknown): CustomAlertRuleFieldIntOperators => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'CustomAlertRuleFieldIntOperators' failed as data isn't a dictionary.`,
    )
  }

  return {
    operators: data.operators,
  } as CustomAlertRuleFieldIntOperators
}

const unmarshalCustomAlertRuleFieldStringOperators = (data: unknown): CustomAlertRuleFieldStringOperators => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'CustomAlertRuleFieldStringOperators' failed as data isn't a dictionary.`,
    )
  }

  return {
    operators: data.operators,
  } as CustomAlertRuleFieldStringOperators
}

const unmarshalCustomAlertRuleField = (data: unknown): CustomAlertRuleField => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'CustomAlertRuleField' failed as data isn't a dictionary.`,
    )
  }

  return {
    intOperators: data.int_operators ? unmarshalCustomAlertRuleFieldIntOperators(data.int_operators) : null,
    name: data.name,
    stringOperators: data.string_operators ? unmarshalCustomAlertRuleFieldStringOperators(data.string_operators) : null,
    type: data.type,
  } as CustomAlertRuleField
}

export const unmarshalRetrieveAvailableFieldsForCustomAlertRulesResponse = (data: unknown): RetrieveAvailableFieldsForCustomAlertRulesResponse => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'RetrieveAvailableFieldsForCustomAlertRulesResponse' failed as data isn't a dictionary.`,
    )
  }

  return {
    fields: unmarshalArrayOfObject(data.fields, unmarshalCustomAlertRuleField),
    totalCount: data.total_count,
  } as RetrieveAvailableFieldsForCustomAlertRulesResponse
}

export const unmarshalSetEnabledAlertRulesResponse = (data: unknown): SetEnabledAlertRulesResponse => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'SetEnabledAlertRulesResponse' failed as data isn't a dictionary.`,
    )
  }

  return {
    alertRules: unmarshalArrayOfObject(data.alert_rules, unmarshalAlertRule),
  } as SetEnabledAlertRulesResponse
}

export const unmarshalSetEnabledCustomAlertRulesResponse = (data: unknown): SetEnabledCustomAlertRulesResponse => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'SetEnabledCustomAlertRulesResponse' failed as data isn't a dictionary.`,
    )
  }

  return {
    customAlertRules: unmarshalArrayOfObject(data.custom_alert_rules, unmarshalCustomAlertRule),
  } as SetEnabledCustomAlertRulesResponse
}

export const unmarshalTestCustomAlertRuleResponse = (data: unknown): TestCustomAlertRuleResponse => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'TestCustomAlertRuleResponse' failed as data isn't a dictionary.`,
    )
  }

  return {
    firing: data.firing,
  } as TestCustomAlertRuleResponse
}

const unmarshalTrailCockpit = (data: unknown): TrailCockpit => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'TrailCockpit' failed as data isn't a dictionary.`,
    )
  }

  return {
    targetProjectId: data.target_project_id,
  } as TrailCockpit
}

export const unmarshalTrail = (data: unknown): Trail => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'Trail' failed as data isn't a dictionary.`,
    )
  }

  return {
    cockpit: data.cockpit ? unmarshalTrailCockpit(data.cockpit) : null,
    organizationId: data.organization_id,
  } as Trail
}

export const marshalCreateCustomAlertRuleRequest = (
  request: CreateCustomAlertRuleRequest,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  description: request.description,
  evaluation_window: request.evaluationWindow,
  name: request.name,
  occurrences: request.occurrences,
  organization_id: request.organizationId ?? defaults.defaultOrganizationId,
  query: request.query,
  severity: request.severity,
})

const marshalExportJobS3 = (
  request: ExportJobS3,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  bucket: request.bucket,
  prefix: request.prefix,
  project_id: request.projectId,
  region: request.region,
})

export const marshalCreateExportJobRequest = (
  request: CreateExportJobRequest,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  name: request.name,
  organization_id: request.organizationId ?? defaults.defaultOrganizationId,
  tags: request.tags,  
  ...resolveOneOf([
    {param: 's3',
      value: (request.s3 != null) ? marshalExportJobS3(request.s3, defaults)
      : undefined,
    },
  ]),
})

export const marshalDisableAlertRulesRequest = (
  request: DisableAlertRulesRequest,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  alert_rule_ids: request.alertRuleIds,
  organization_id: request.organizationId ?? defaults.defaultOrganizationId,
})

export const marshalDisableCustomAlertRulesRequest = (
  request: DisableCustomAlertRulesRequest,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  custom_alert_rule_ids: request.customAlertRuleIds,
  organization_id: request.organizationId ?? defaults.defaultOrganizationId,
})

export const marshalEnableAlertRulesRequest = (
  request: EnableAlertRulesRequest,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  alert_rule_ids: request.alertRuleIds,
  organization_id: request.organizationId ?? defaults.defaultOrganizationId,
})

export const marshalEnableCustomAlertRulesRequest = (
  request: EnableCustomAlertRulesRequest,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  custom_alert_rule_ids: request.customAlertRuleIds,
  organization_id: request.organizationId ?? defaults.defaultOrganizationId,
})

export const marshalSetEnabledAlertRulesRequest = (
  request: SetEnabledAlertRulesRequest,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  enabled_alert_rule_ids: request.enabledAlertRuleIds,
  organization_id: request.organizationId ?? defaults.defaultOrganizationId,
})

export const marshalSetEnabledCustomAlertRulesRequest = (
  request: SetEnabledCustomAlertRulesRequest,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  enabled_custom_alert_rule_ids: request.enabledCustomAlertRuleIds,
  organization_id: request.organizationId ?? defaults.defaultOrganizationId,
})

export const marshalTestCustomAlertRuleRequest = (
  request: TestCustomAlertRuleRequest,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  evaluation_window: request.evaluationWindow,
  occurrences: request.occurrences,
  organization_id: request.organizationId ?? defaults.defaultOrganizationId,
  query: request.query,
})

export const marshalUpdateCustomAlertRuleRequest = (
  request: UpdateCustomAlertRuleRequest,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  description: request.description,
  name: request.name,
})

const marshalTrailCockpit = (
  request: TrailCockpit,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  target_project_id: request.targetProjectId,
})

export const marshalUpdateTrailRequest = (
  request: UpdateTrailRequest,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  cockpit: ((request.cockpit != null) ?  marshalTrailCockpit(request.cockpit, defaults): undefined),
})
