// This file was automatically generated. DO NOT EDIT.
// If you have any remark or suggestion do not hesitate to open an issue.
import randomName from '@scaleway/random-name'
import { isJSONObject, marshalBlobToScwFile, marshalDecimal, marshalMoney, marshalScwFile, marshalTimeSeries, resolveOneOf, unmarshalArrayOfObject, unmarshalDate, unmarshalDecimal, unmarshalMapOfObject, unmarshalMoney, unmarshalScwFile, unmarshalServiceInfo, unmarshalTimeSeries, unmarshalTimeSeriesPoint } from '@scaleway/sdk-client'
import type { Zone as ScwZone, Region as ScwRegion, DefaultValues } from '@scaleway/sdk-client'
import type {
  Ip,
  IpamIP,
  SubscriberEmailConfig,
  SubscriberWebhookConfig,
  Subscriber,
  HealthCheckHttpConfig,
  HealthCheckHttpsConfig,
  HealthCheckLdapConfig,
  HealthCheckMysqlConfig,
  HealthCheckPgsqlConfig,
  HealthCheckRedisConfig,
  HealthCheckTcpConfig,
  HealthCheck,
  Instance,
  Lb,
  Backend,
  Certificate,
  Frontend,
  AclActionRedirect,
  AclAction,
  AclMatch,
  Acl,
  PrivateNetworkDHCPConfig,
  PrivateNetworkIpamConfig,
  PrivateNetworkStaticConfig,
  PrivateNetwork,
  RouteMatch,
  Route,
  BackendServerStats,
  LbStats,
  ListAclResponse,
  ListBackendStatsResponse,
  ListBackendsResponse,
  ListCertificatesResponse,
  LbPeer,
  FailoverGroup,
  ListFailoverGroupsResponse,
  ListFrontendsResponse,
  ListIpsResponse,
  ListLbPrivateNetworksResponse,
  LbType,
  ListLbTypesResponse,
  ListLbsResponse,
  ListRoutesResponse,
  ListSubscriberResponse,
  SetAclsResponse,
  AddBackendServersRequest,
  AttachPrivateNetworkRequest,
  CreateAclRequest,
  CreateBackendRequest,
  CreateCertificateRequestCustomCertificate,
  CreateCertificateRequestLetsencryptConfig,
  CreateCertificateRequest,
  CreateFrontendRequest,
  CreateIpRequest,
  CreateLbRequest,
  CreateRouteRequest,
  CreateSubscriberRequest,
  MigrateLbRequest,
  RemoveBackendServersRequest,
  SetBackendServersRequest,
  SubscribeToLbRequest,
  UpdateAclRequest,
  UpdateBackendRequest,
  UpdateCertificateRequest,
  UpdateFrontendRequest,
  UpdateHealthCheckRequest,
  UpdateIpRequest,
  UpdateLbRequest,
  UpdateRouteRequest,
  UpdateSubscriberRequest,
  ZonedApiAddBackendServersRequest,
  ZonedApiAttachIpamIPRequest,
  ZonedApiAttachPrivateNetworkRequest,
  ZonedApiCreateAclRequest,
  ZonedApiCreateBackendRequest,
  ZonedApiCreateCertificateRequest,
  ZonedApiCreateFrontendRequest,
  ZonedApiCreateIpRequest,
  ZonedApiCreateLbRequest,
  ZonedApiCreateRouteRequest,
  ZonedApiCreateSubscriberRequest,
  ZonedApiDetachPrivateNetworkRequest,
  ZonedApiMigrateLbRequest,
  ZonedApiMoveRegionalIpamIPRequest,
  ZonedApiRemoveBackendServersRequest,
  AclSpec,
  ZonedApiSetAclsRequest,
  ZonedApiSetBackendServersRequest,
  ZonedApiSubscribeToLbRequest,
  ZonedApiUpdateAclRequest,
  ZonedApiUpdateBackendRequest,
  ZonedApiUpdateCertificateRequest,
  ZonedApiUpdateFrontendRequest,
  ZonedApiUpdateHealthCheckRequest,
  ZonedApiUpdateIpRequest,
  ZonedApiUpdateLbRequest,
  ZonedApiUpdateRouteRequest,
  ZonedApiUpdateSubscriberRequest,
} from './types.gen.js'

export const unmarshalIp = (data: unknown): Ip => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'Ip' failed as data isn't a dictionary.`,
    )
  }

  return {
    id: data.id,
    ipAddress: data.ip_address,
    ipamIpId: data.ipam_ip_id ?? null,
    ipamIpSrn: data.ipam_ip_srn ?? null,
    lbId: data.lb_id ?? null,
    organizationId: data.organization_id,
    projectId: data.project_id,
    region: data.region ?? null,
    reverse: data.reverse,
    srn: data.srn,
    tags: data.tags,
    zone: data.zone,
  } as Ip
}

export const unmarshalIpamIP = (data: unknown): IpamIP => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'IpamIP' failed as data isn't a dictionary.`,
    )
  }

  return {
    id: data.id,
    ipAddress: data.ip_address,
    ipSrn: data.ip_srn,
  } as IpamIP
}

const unmarshalSubscriberEmailConfig = (data: unknown): SubscriberEmailConfig => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'SubscriberEmailConfig' failed as data isn't a dictionary.`,
    )
  }

  return {
    email: data.email,
  } as SubscriberEmailConfig
}

const unmarshalSubscriberWebhookConfig = (data: unknown): SubscriberWebhookConfig => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'SubscriberWebhookConfig' failed as data isn't a dictionary.`,
    )
  }

  return {
    uri: data.uri,
  } as SubscriberWebhookConfig
}

export const unmarshalSubscriber = (data: unknown): Subscriber => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'Subscriber' failed as data isn't a dictionary.`,
    )
  }

  return {
    emailConfig: data.email_config ? unmarshalSubscriberEmailConfig(data.email_config) : null,
    id: data.id,
    name: data.name,
    srn: data.srn,
    webhookConfig: data.webhook_config ? unmarshalSubscriberWebhookConfig(data.webhook_config) : null,
    zone: data.zone,
  } as Subscriber
}

const unmarshalHealthCheckHttpConfig = (data: unknown): HealthCheckHttpConfig => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'HealthCheckHttpConfig' failed as data isn't a dictionary.`,
    )
  }

  return {
    code: data.code ?? null,
    hostHeader: data.host_header,
    method: data.method,
    uri: data.uri,
  } as HealthCheckHttpConfig
}

const unmarshalHealthCheckHttpsConfig = (data: unknown): HealthCheckHttpsConfig => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'HealthCheckHttpsConfig' failed as data isn't a dictionary.`,
    )
  }

  return {
    code: data.code ?? null,
    hostHeader: data.host_header,
    method: data.method,
    sni: data.sni,
    uri: data.uri,
  } as HealthCheckHttpsConfig
}

const unmarshalHealthCheckLdapConfig = (data: unknown): HealthCheckLdapConfig => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'HealthCheckLdapConfig' failed as data isn't a dictionary.`,
    )
  }

  return {
  } as HealthCheckLdapConfig
}

const unmarshalHealthCheckMysqlConfig = (data: unknown): HealthCheckMysqlConfig => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'HealthCheckMysqlConfig' failed as data isn't a dictionary.`,
    )
  }

  return {
    user: data.user,
  } as HealthCheckMysqlConfig
}

const unmarshalHealthCheckPgsqlConfig = (data: unknown): HealthCheckPgsqlConfig => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'HealthCheckPgsqlConfig' failed as data isn't a dictionary.`,
    )
  }

  return {
    user: data.user,
  } as HealthCheckPgsqlConfig
}

const unmarshalHealthCheckRedisConfig = (data: unknown): HealthCheckRedisConfig => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'HealthCheckRedisConfig' failed as data isn't a dictionary.`,
    )
  }

  return {
  } as HealthCheckRedisConfig
}

const unmarshalHealthCheckTcpConfig = (data: unknown): HealthCheckTcpConfig => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'HealthCheckTcpConfig' failed as data isn't a dictionary.`,
    )
  }

  return {
  } as HealthCheckTcpConfig
}

export const unmarshalHealthCheck = (data: unknown): HealthCheck => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'HealthCheck' failed as data isn't a dictionary.`,
    )
  }

  return {
    checkDelay: data.check_delay ?? null,
    checkMaxRetries: data.check_max_retries,
    checkSendProxy: data.check_send_proxy,
    checkTimeout: data.check_timeout ?? null,
    httpConfig: data.http_config ? unmarshalHealthCheckHttpConfig(data.http_config) : null,
    httpsConfig: data.https_config ? unmarshalHealthCheckHttpsConfig(data.https_config) : null,
    ldapConfig: data.ldap_config ? unmarshalHealthCheckLdapConfig(data.ldap_config) : null,
    mysqlConfig: data.mysql_config ? unmarshalHealthCheckMysqlConfig(data.mysql_config) : null,
    pgsqlConfig: data.pgsql_config ? unmarshalHealthCheckPgsqlConfig(data.pgsql_config) : null,
    port: data.port,
    redisConfig: data.redis_config ? unmarshalHealthCheckRedisConfig(data.redis_config) : null,
    tcpConfig: data.tcp_config ? unmarshalHealthCheckTcpConfig(data.tcp_config) : null,
    transientCheckDelay: data.transient_check_delay ?? null,
  } as HealthCheck
}

const unmarshalInstance = (data: unknown): Instance => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'Instance' failed as data isn't a dictionary.`,
    )
  }

  return {
    createdAt: unmarshalDate(data.created_at) ?? null,
    id: data.id,
    ipAddress: data.ip_address,
    region: data.region ?? null,
    status: data.status,
    updatedAt: unmarshalDate(data.updated_at) ?? null,
    zone: data.zone,
  } as Instance
}

export const unmarshalLb = (data: unknown): Lb => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'Lb' failed as data isn't a dictionary.`,
    )
  }

  return {
    backendCount: data.backend_count,
    createdAt: unmarshalDate(data.created_at) ?? null,
    description: data.description,
    frontendCount: data.frontend_count,
    id: data.id,
    instances: unmarshalArrayOfObject(data.instances, unmarshalInstance),
    ip: unmarshalArrayOfObject(data.ip, unmarshalIp),
    ipamIps: unmarshalArrayOfObject(data.ipam_ips, unmarshalIpamIP),
    name: data.name,
    organizationId: data.organization_id,
    privateNetworkCount: data.private_network_count,
    projectId: data.project_id,
    region: data.region ?? null,
    routeCount: data.route_count,
    srn: data.srn,
    sslCompatibilityLevel: data.ssl_compatibility_level,
    status: data.status,
    subscriber: data.subscriber ? unmarshalSubscriber(data.subscriber) : null,
    tags: data.tags,
    type: data.type,
    updatedAt: unmarshalDate(data.updated_at) ?? null,
    zone: data.zone,
  } as Lb
}

export const unmarshalBackend = (data: unknown): Backend => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'Backend' failed as data isn't a dictionary.`,
    )
  }

  return {
    createdAt: unmarshalDate(data.created_at) ?? null,
    failoverHost: data.failover_host ?? null,
    forwardPort: data.forward_port,
    forwardPortAlgorithm: data.forward_port_algorithm,
    forwardProtocol: data.forward_protocol,
    healthCheck: data.health_check ? unmarshalHealthCheck(data.health_check) : null,
    host: data.host ?? null,
    id: data.id,
    ignoreSslServerVerify: data.ignore_ssl_server_verify ?? null,
    lb: data.lb ? unmarshalLb(data.lb) : null,
    maxConnections: data.max_connections ?? null,
    maxRetries: data.max_retries ?? null,
    name: data.name,
    onMarkedDownAction: data.on_marked_down_action,
    pool: data.pool,
    proxyProtocol: data.proxy_protocol,
    redispatchAttemptCount: data.redispatch_attempt_count ?? null,
    sendProxyV2: data.send_proxy_v2 ?? null,
    srn: data.srn,
    sslBridging: data.ssl_bridging ?? null,
    stickySessions: data.sticky_sessions,
    stickySessionsCookieName: data.sticky_sessions_cookie_name,
    timeoutConnect: data.timeout_connect ?? null,
    timeoutQueue: data.timeout_queue ?? null,
    timeoutServer: data.timeout_server ?? null,
    timeoutTunnel: data.timeout_tunnel ?? null,
    updatedAt: unmarshalDate(data.updated_at) ?? null,
    zone: data.zone,
  } as Backend
}

export const unmarshalCertificate = (data: unknown): Certificate => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'Certificate' failed as data isn't a dictionary.`,
    )
  }

  return {
    commonName: data.common_name,
    createdAt: unmarshalDate(data.created_at) ?? null,
    fingerprint: data.fingerprint,
    id: data.id,
    lb: data.lb ? unmarshalLb(data.lb) : null,
    name: data.name,
    notValidAfter: unmarshalDate(data.not_valid_after) ?? null,
    notValidBefore: unmarshalDate(data.not_valid_before) ?? null,
    srn: data.srn,
    status: data.status,
    statusDetails: data.status_details ?? null,
    subjectAlternativeName: data.subject_alternative_name,
    type: data.type,
    updatedAt: unmarshalDate(data.updated_at) ?? null,
    zone: data.zone,
  } as Certificate
}

export const unmarshalFrontend = (data: unknown): Frontend => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'Frontend' failed as data isn't a dictionary.`,
    )
  }

  return {
    backend: data.backend ? unmarshalBackend(data.backend) : null,
    certificate: data.certificate ? unmarshalCertificate(data.certificate) : null,
    certificateIds: data.certificate_ids,
    connectionRateLimit: data.connection_rate_limit ?? null,
    createdAt: unmarshalDate(data.created_at) ?? null,
    enableAccessLogs: data.enable_access_logs,
    enableHttp3: data.enable_http3,
    id: data.id,
    inboundPort: data.inbound_port,
    lb: data.lb ? unmarshalLb(data.lb) : null,
    name: data.name,
    srn: data.srn,
    timeoutClient: data.timeout_client ?? null,
    updatedAt: unmarshalDate(data.updated_at) ?? null,
    zone: data.zone,
  } as Frontend
}

const unmarshalAclActionRedirect = (data: unknown): AclActionRedirect => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'AclActionRedirect' failed as data isn't a dictionary.`,
    )
  }

  return {
    code: data.code ?? null,
    target: data.target,
    type: data.type,
  } as AclActionRedirect
}

const unmarshalAclAction = (data: unknown): AclAction => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'AclAction' failed as data isn't a dictionary.`,
    )
  }

  return {
    redirect: data.redirect ? unmarshalAclActionRedirect(data.redirect) : null,
    type: data.type,
  } as AclAction
}

const unmarshalAclMatch = (data: unknown): AclMatch => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'AclMatch' failed as data isn't a dictionary.`,
    )
  }

  return {
    httpFilter: data.http_filter,
    httpFilterOption: data.http_filter_option ?? null,
    httpFilterValue: data.http_filter_value,
    invert: data.invert,
    ipSubnet: data.ip_subnet,
    ipsEdgeServices: data.ips_edge_services,
  } as AclMatch
}

export const unmarshalAcl = (data: unknown): Acl => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'Acl' failed as data isn't a dictionary.`,
    )
  }

  return {
    action: data.action ? unmarshalAclAction(data.action) : null,
    createdAt: unmarshalDate(data.created_at) ?? null,
    description: data.description,
    frontend: data.frontend ? unmarshalFrontend(data.frontend) : null,
    id: data.id,
    index: data.index,
    match: data.match ? unmarshalAclMatch(data.match) : null,
    name: data.name,
    srn: data.srn,
    updatedAt: unmarshalDate(data.updated_at) ?? null,
    zone: data.zone,
  } as Acl
}

const unmarshalPrivateNetworkDHCPConfig = (data: unknown): PrivateNetworkDHCPConfig => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'PrivateNetworkDHCPConfig' failed as data isn't a dictionary.`,
    )
  }

  return {
    ipId: data.ip_id ?? null,
  } as PrivateNetworkDHCPConfig
}

const unmarshalPrivateNetworkIpamConfig = (data: unknown): PrivateNetworkIpamConfig => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'PrivateNetworkIpamConfig' failed as data isn't a dictionary.`,
    )
  }

  return {
  } as PrivateNetworkIpamConfig
}

const unmarshalPrivateNetworkStaticConfig = (data: unknown): PrivateNetworkStaticConfig => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'PrivateNetworkStaticConfig' failed as data isn't a dictionary.`,
    )
  }

  return {
    ipAddress: data.ip_address ? data.ip_address : null,
  } as PrivateNetworkStaticConfig
}

export const unmarshalPrivateNetwork = (data: unknown): PrivateNetwork => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'PrivateNetwork' failed as data isn't a dictionary.`,
    )
  }

  return {
    createdAt: unmarshalDate(data.created_at) ?? null,
    dhcpConfig: data.dhcp_config ? unmarshalPrivateNetworkDHCPConfig(data.dhcp_config) : null,
    ipamConfig: data.ipam_config ? unmarshalPrivateNetworkIpamConfig(data.ipam_config) : null,
    ipamIds: data.ipam_ids,
    lb: data.lb ? unmarshalLb(data.lb) : null,
    privateNetworkId: data.private_network_id,
    privateNetworkSrn: data.private_network_srn,
    staticConfig: data.static_config ? unmarshalPrivateNetworkStaticConfig(data.static_config) : null,
    status: data.status,
    updatedAt: unmarshalDate(data.updated_at) ?? null,
  } as PrivateNetwork
}

const unmarshalRouteMatch = (data: unknown): RouteMatch => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'RouteMatch' failed as data isn't a dictionary.`,
    )
  }

  return {
    hostHeader: data.host_header ?? null,
    matchSubdomains: data.match_subdomains,
    pathBegin: data.path_begin ?? null,
    sni: data.sni ?? null,
  } as RouteMatch
}

export const unmarshalRoute = (data: unknown): Route => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'Route' failed as data isn't a dictionary.`,
    )
  }

  return {
    backendId: data.backend_id,
    createdAt: unmarshalDate(data.created_at) ?? null,
    frontendId: data.frontend_id,
    id: data.id,
    match: data.match ? unmarshalRouteMatch(data.match) : null,
    srn: data.srn,
    updatedAt: unmarshalDate(data.updated_at) ?? null,
    zone: data.zone,
  } as Route
}

export const unmarshalBackendServerStats = (data: unknown): BackendServerStats => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'BackendServerStats' failed as data isn't a dictionary.`,
    )
  }

  return {
    backendId: data.backend_id,
    instanceId: data.instance_id,
    ip: data.ip,
    lastHealthCheckStatus: data.last_health_check_status,
    serverState: data.server_state,
    serverStateChangedAt: unmarshalDate(data.server_state_changed_at) ?? null,
  } as BackendServerStats
}

export const unmarshalLbStats = (data: unknown): LbStats => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'LbStats' failed as data isn't a dictionary.`,
    )
  }

  return {
    backendServersStats: unmarshalArrayOfObject(data.backend_servers_stats, unmarshalBackendServerStats),
  } as LbStats
}

export const unmarshalListAclResponse = (data: unknown): ListAclResponse => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'ListAclResponse' failed as data isn't a dictionary.`,
    )
  }

  return {
    acls: unmarshalArrayOfObject(data.acls, unmarshalAcl),
    totalCount: data.total_count,
  } as ListAclResponse
}

export const unmarshalListBackendStatsResponse = (data: unknown): ListBackendStatsResponse => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'ListBackendStatsResponse' failed as data isn't a dictionary.`,
    )
  }

  return {
    backendServersStats: unmarshalArrayOfObject(data.backend_servers_stats, unmarshalBackendServerStats),
    totalCount: data.total_count,
  } as ListBackendStatsResponse
}

export const unmarshalListBackendsResponse = (data: unknown): ListBackendsResponse => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'ListBackendsResponse' failed as data isn't a dictionary.`,
    )
  }

  return {
    backends: unmarshalArrayOfObject(data.backends, unmarshalBackend),
    totalCount: data.total_count,
  } as ListBackendsResponse
}

export const unmarshalListCertificatesResponse = (data: unknown): ListCertificatesResponse => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'ListCertificatesResponse' failed as data isn't a dictionary.`,
    )
  }

  return {
    certificates: unmarshalArrayOfObject(data.certificates, unmarshalCertificate),
    totalCount: data.total_count,
  } as ListCertificatesResponse
}

const unmarshalLbPeer = (data: unknown): LbPeer => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'LbPeer' failed as data isn't a dictionary.`,
    )
  }

  return {
    active: data.active,
    lbId: data.lb_id,
    lbZone: data.lb_zone,
  } as LbPeer
}

const unmarshalFailoverGroup = (data: unknown): FailoverGroup => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'FailoverGroup' failed as data isn't a dictionary.`,
    )
  }

  return {
    ipamId: data.ipam_id,
    lbs: unmarshalArrayOfObject(data.lbs, unmarshalLbPeer),
  } as FailoverGroup
}

export const unmarshalListFailoverGroupsResponse = (data: unknown): ListFailoverGroupsResponse => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'ListFailoverGroupsResponse' failed as data isn't a dictionary.`,
    )
  }

  return {
    failoverGroups: unmarshalArrayOfObject(data.failover_groups, unmarshalFailoverGroup),
    totalCount: data.total_count,
  } as ListFailoverGroupsResponse
}

export const unmarshalListFrontendsResponse = (data: unknown): ListFrontendsResponse => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'ListFrontendsResponse' failed as data isn't a dictionary.`,
    )
  }

  return {
    frontends: unmarshalArrayOfObject(data.frontends, unmarshalFrontend),
    totalCount: data.total_count,
  } as ListFrontendsResponse
}

export const unmarshalListIpsResponse = (data: unknown): ListIpsResponse => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'ListIpsResponse' failed as data isn't a dictionary.`,
    )
  }

  return {
    ips: unmarshalArrayOfObject(data.ips, unmarshalIp),
    totalCount: data.total_count,
  } as ListIpsResponse
}

export const unmarshalListLbPrivateNetworksResponse = (data: unknown): ListLbPrivateNetworksResponse => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'ListLbPrivateNetworksResponse' failed as data isn't a dictionary.`,
    )
  }

  return {
    privateNetwork: unmarshalArrayOfObject(data.private_network, unmarshalPrivateNetwork),
    totalCount: data.total_count,
  } as ListLbPrivateNetworksResponse
}

const unmarshalLbType = (data: unknown): LbType => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'LbType' failed as data isn't a dictionary.`,
    )
  }

  return {
    bandwidth: data.bandwidth,
    description: data.description,
    multicloud: data.multicloud,
    name: data.name,
    region: data.region ?? null,
    srn: data.srn,
    stockStatus: data.stock_status,
    zone: data.zone,
  } as LbType
}

export const unmarshalListLbTypesResponse = (data: unknown): ListLbTypesResponse => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'ListLbTypesResponse' failed as data isn't a dictionary.`,
    )
  }

  return {
    lbTypes: unmarshalArrayOfObject(data.lb_types, unmarshalLbType),
    totalCount: data.total_count,
  } as ListLbTypesResponse
}

export const unmarshalListLbsResponse = (data: unknown): ListLbsResponse => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'ListLbsResponse' failed as data isn't a dictionary.`,
    )
  }

  return {
    lbs: unmarshalArrayOfObject(data.lbs, unmarshalLb),
    totalCount: data.total_count,
  } as ListLbsResponse
}

export const unmarshalListRoutesResponse = (data: unknown): ListRoutesResponse => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'ListRoutesResponse' failed as data isn't a dictionary.`,
    )
  }

  return {
    routes: unmarshalArrayOfObject(data.routes, unmarshalRoute),
    totalCount: data.total_count,
  } as ListRoutesResponse
}

export const unmarshalListSubscriberResponse = (data: unknown): ListSubscriberResponse => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'ListSubscriberResponse' failed as data isn't a dictionary.`,
    )
  }

  return {
    subscribers: unmarshalArrayOfObject(data.subscribers, unmarshalSubscriber),
    totalCount: data.total_count,
  } as ListSubscriberResponse
}

export const unmarshalSetAclsResponse = (data: unknown): SetAclsResponse => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'SetAclsResponse' failed as data isn't a dictionary.`,
    )
  }

  return {
    acls: unmarshalArrayOfObject(data.acls, unmarshalAcl),
    totalCount: data.total_count,
  } as SetAclsResponse
}

export const marshalAddBackendServersRequest = (
  request: AddBackendServersRequest,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  server_ip: request.serverIp,
})

const marshalPrivateNetworkDHCPConfig = (
  request: PrivateNetworkDHCPConfig,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  ip_id: request.ipId,
})

const marshalPrivateNetworkIpamConfig = (
  request: PrivateNetworkIpamConfig,
  defaults: DefaultValues,
): Record<string, unknown> => ({
})

const marshalPrivateNetworkStaticConfig = (
  request: PrivateNetworkStaticConfig,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  ip_address: request.ipAddress,
})

export const marshalAttachPrivateNetworkRequest = (
  request: AttachPrivateNetworkRequest,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  ipam_ids: request.ipamIds,  
  ...resolveOneOf([
    {param: 'static_config',
      value: (request.staticConfig != null) ? marshalPrivateNetworkStaticConfig(request.staticConfig, defaults)
      : undefined,
    },
    {param: 'dhcp_config',
      value: (request.dhcpConfig != null) ? marshalPrivateNetworkDHCPConfig(request.dhcpConfig, defaults)
      : undefined,
    },
    {param: 'ipam_config',
      value: (request.ipamConfig != null) ? marshalPrivateNetworkIpamConfig(request.ipamConfig, defaults)
      : undefined,
    },
  ]),
})

const marshalAclActionRedirect = (
  request: AclActionRedirect,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  code: request.code,
  target: request.target,
  type: request.type,
})

const marshalAclAction = (
  request: AclAction,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  redirect: ((request.redirect != null) ?  marshalAclActionRedirect(request.redirect, defaults): undefined),
  type: request.type,
})

const marshalAclMatch = (
  request: AclMatch,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  http_filter: request.httpFilter,
  http_filter_option: request.httpFilterOption,
  http_filter_value: request.httpFilterValue,
  invert: request.invert,
  ip_subnet: request.ipSubnet,
  ips_edge_services: request.ipsEdgeServices,
})

export const marshalCreateAclRequest = (
  request: CreateAclRequest,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  action:  marshalAclAction(request.action, defaults),
  description: request.description,
  index: request.index,
  match: ((request.match != null) ?  marshalAclMatch(request.match, defaults): undefined),
  name: request.name || randomName('acl'),
})

const marshalHealthCheckHttpConfig = (
  request: HealthCheckHttpConfig,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  code: request.code,
  host_header: request.hostHeader,
  method: request.method,
  uri: request.uri,
})

const marshalHealthCheckHttpsConfig = (
  request: HealthCheckHttpsConfig,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  code: request.code,
  host_header: request.hostHeader,
  method: request.method,
  sni: request.sni,
  uri: request.uri,
})

const marshalHealthCheckLdapConfig = (
  request: HealthCheckLdapConfig,
  defaults: DefaultValues,
): Record<string, unknown> => ({
})

const marshalHealthCheckMysqlConfig = (
  request: HealthCheckMysqlConfig,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  user: request.user,
})

const marshalHealthCheckPgsqlConfig = (
  request: HealthCheckPgsqlConfig,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  user: request.user,
})

const marshalHealthCheckRedisConfig = (
  request: HealthCheckRedisConfig,
  defaults: DefaultValues,
): Record<string, unknown> => ({
})

const marshalHealthCheckTcpConfig = (
  request: HealthCheckTcpConfig,
  defaults: DefaultValues,
): Record<string, unknown> => ({
})

const marshalHealthCheck = (
  request: HealthCheck,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  check_delay: request.checkDelay,
  check_max_retries: request.checkMaxRetries,
  check_send_proxy: request.checkSendProxy,
  check_timeout: request.checkTimeout,
  port: request.port,
  transient_check_delay: request.transientCheckDelay,  
  ...resolveOneOf([
    {param: 'tcp_config',
      value: (request.tcpConfig != null) ? marshalHealthCheckTcpConfig(request.tcpConfig, defaults)
      : undefined,
    },
    {param: 'mysql_config',
      value: (request.mysqlConfig != null) ? marshalHealthCheckMysqlConfig(request.mysqlConfig, defaults)
      : undefined,
    },
    {param: 'pgsql_config',
      value: (request.pgsqlConfig != null) ? marshalHealthCheckPgsqlConfig(request.pgsqlConfig, defaults)
      : undefined,
    },
    {param: 'ldap_config',
      value: (request.ldapConfig != null) ? marshalHealthCheckLdapConfig(request.ldapConfig, defaults)
      : undefined,
    },
    {param: 'redis_config',
      value: (request.redisConfig != null) ? marshalHealthCheckRedisConfig(request.redisConfig, defaults)
      : undefined,
    },
    {param: 'http_config',
      value: (request.httpConfig != null) ? marshalHealthCheckHttpConfig(request.httpConfig, defaults)
      : undefined,
    },
    {param: 'https_config',
      value: (request.httpsConfig != null) ? marshalHealthCheckHttpsConfig(request.httpsConfig, defaults)
      : undefined,
    },
  ]),
})

export const marshalCreateBackendRequest = (
  request: CreateBackendRequest,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  failover_host: request.failoverHost,
  forward_port: request.forwardPort,
  forward_port_algorithm: request.forwardPortAlgorithm,
  forward_protocol: request.forwardProtocol,
  health_check:  marshalHealthCheck(request.healthCheck, defaults),
  host: request.host,
  ignore_ssl_server_verify: request.ignoreSslServerVerify,
  max_connections: request.maxConnections,
  max_retries: request.maxRetries,
  name: request.name || randomName('lbb'),
  on_marked_down_action: request.onMarkedDownAction,
  proxy_protocol: request.proxyProtocol,
  redispatch_attempt_count: request.redispatchAttemptCount,
  send_proxy_v2: request.sendProxyV2,
  server_ip: request.serverIp,
  ssl_bridging: request.sslBridging,
  sticky_sessions: request.stickySessions,
  sticky_sessions_cookie_name: request.stickySessionsCookieName,
  timeout_connect: request.timeoutConnect,
  timeout_queue: request.timeoutQueue,
  timeout_server: request.timeoutServer,
  timeout_tunnel: request.timeoutTunnel,
})

const marshalCreateCertificateRequestCustomCertificate = (
  request: CreateCertificateRequestCustomCertificate,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  certificate_chain: request.certificateChain,
})

const marshalCreateCertificateRequestLetsencryptConfig = (
  request: CreateCertificateRequestLetsencryptConfig,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  common_name: request.commonName,
  subject_alternative_name: request.subjectAlternativeName,
})

export const marshalCreateCertificateRequest = (
  request: CreateCertificateRequest,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  name: request.name || randomName('certificate'),  
  ...resolveOneOf([
    {param: 'letsencrypt',
      value: (request.letsencrypt != null) ? marshalCreateCertificateRequestLetsencryptConfig(request.letsencrypt, defaults)
      : undefined,
    },
    {param: 'custom_certificate',
      value: (request.customCertificate != null) ? marshalCreateCertificateRequestCustomCertificate(request.customCertificate, defaults)
      : undefined,
    },
  ]),
})

export const marshalCreateFrontendRequest = (
  request: CreateFrontendRequest,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  backend_id: request.backendId,
  certificate_id: request.certificateId,
  certificate_ids: request.certificateIds,
  connection_rate_limit: request.connectionRateLimit,
  enable_access_logs: request.enableAccessLogs,
  enable_http3: request.enableHttp3,
  inbound_port: request.inboundPort,
  name: request.name || randomName('lbf'),
  timeout_client: request.timeoutClient,
})

export const marshalCreateIpRequest = (
  request: CreateIpRequest,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  is_ipv6: request.isIpv6,
  reverse: request.reverse,
  tags: request.tags,  
  ...resolveOneOf([
    {default: defaults.defaultProjectId,param: 'project_id',
      value: request.projectId,
    },
    {default: defaults.defaultOrganizationId,param: 'organization_id',
      value: request.organizationId,
    },
  ]),
})

export const marshalCreateLbRequest = (
  request: CreateLbRequest,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  assign_flexible_ip: request.assignFlexibleIp,
  assign_flexible_ipv6: request.assignFlexibleIpv6,
  description: request.description,
  ip_id: request.ipId,
  ip_ids: request.ipIds,
  ipam_ip_ids: request.ipamIpIds,
  name: request.name || randomName('lb'),
  ssl_compatibility_level: request.sslCompatibilityLevel,
  tags: request.tags,
  type: request.type,  
  ...resolveOneOf([
    {default: defaults.defaultProjectId,param: 'project_id',
      value: request.projectId,
    },
    {default: defaults.defaultOrganizationId,param: 'organization_id',
      value: request.organizationId,
    },
  ]),
})

const marshalRouteMatch = (
  request: RouteMatch,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  match_subdomains: request.matchSubdomains,  
  ...resolveOneOf([
    {param: 'sni',
      value: request.sni,
    },
    {param: 'host_header',
      value: request.hostHeader,
    },
    {param: 'path_begin',
      value: request.pathBegin,
    },
  ]),
})

export const marshalCreateRouteRequest = (
  request: CreateRouteRequest,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  backend_id: request.backendId,
  frontend_id: request.frontendId,
  match: ((request.match != null) ?  marshalRouteMatch(request.match, defaults): undefined),
})

const marshalSubscriberEmailConfig = (
  request: SubscriberEmailConfig,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  email: request.email,
})

const marshalSubscriberWebhookConfig = (
  request: SubscriberWebhookConfig,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  uri: request.uri,
})

export const marshalCreateSubscriberRequest = (
  request: CreateSubscriberRequest,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  name: request.name,  
  ...resolveOneOf([
    {default: defaults.defaultProjectId,param: 'project_id',
      value: request.projectId,
    },
    {default: defaults.defaultOrganizationId,param: 'organization_id',
      value: request.organizationId,
    },
  ]),  
  ...resolveOneOf([
    {param: 'email_config',
      value: (request.emailConfig != null) ? marshalSubscriberEmailConfig(request.emailConfig, defaults)
      : undefined,
    },
    {param: 'webhook_config',
      value: (request.webhookConfig != null) ? marshalSubscriberWebhookConfig(request.webhookConfig, defaults)
      : undefined,
    },
  ]),
})

export const marshalMigrateLbRequest = (
  request: MigrateLbRequest,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  type: request.type,
})

export const marshalRemoveBackendServersRequest = (
  request: RemoveBackendServersRequest,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  server_ip: request.serverIp,
})

export const marshalSetBackendServersRequest = (
  request: SetBackendServersRequest,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  server_ip: request.serverIp,
})

export const marshalSubscribeToLbRequest = (
  request: SubscribeToLbRequest,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  subscriber_id: request.subscriberId,
})

export const marshalUpdateAclRequest = (
  request: UpdateAclRequest,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  action:  marshalAclAction(request.action, defaults),
  description: request.description,
  index: request.index,
  match: ((request.match != null) ?  marshalAclMatch(request.match, defaults): undefined),
  name: request.name,
})

export const marshalUpdateBackendRequest = (
  request: UpdateBackendRequest,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  failover_host: request.failoverHost,
  forward_port: request.forwardPort,
  forward_port_algorithm: request.forwardPortAlgorithm,
  forward_protocol: request.forwardProtocol,
  host: request.host,
  ignore_ssl_server_verify: request.ignoreSslServerVerify,
  max_connections: request.maxConnections,
  max_retries: request.maxRetries,
  name: request.name,
  on_marked_down_action: request.onMarkedDownAction,
  proxy_protocol: request.proxyProtocol,
  redispatch_attempt_count: request.redispatchAttemptCount,
  send_proxy_v2: request.sendProxyV2,
  ssl_bridging: request.sslBridging,
  sticky_sessions: request.stickySessions,
  sticky_sessions_cookie_name: request.stickySessionsCookieName,
  timeout_connect: request.timeoutConnect,
  timeout_queue: request.timeoutQueue,
  timeout_server: request.timeoutServer,
  timeout_tunnel: request.timeoutTunnel,
})

export const marshalUpdateCertificateRequest = (
  request: UpdateCertificateRequest,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  name: request.name,
})

export const marshalUpdateFrontendRequest = (
  request: UpdateFrontendRequest,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  backend_id: request.backendId,
  certificate_id: request.certificateId,
  certificate_ids: request.certificateIds,
  connection_rate_limit: request.connectionRateLimit,
  enable_access_logs: request.enableAccessLogs,
  enable_http3: request.enableHttp3,
  inbound_port: request.inboundPort,
  name: request.name,
  timeout_client: request.timeoutClient,
})

export const marshalUpdateHealthCheckRequest = (
  request: UpdateHealthCheckRequest,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  check_delay: request.checkDelay,
  check_max_retries: request.checkMaxRetries,
  check_send_proxy: request.checkSendProxy,
  check_timeout: request.checkTimeout,
  port: request.port,
  transient_check_delay: request.transientCheckDelay,  
  ...resolveOneOf([
    {param: 'tcp_config',
      value: (request.tcpConfig != null) ? marshalHealthCheckTcpConfig(request.tcpConfig, defaults)
      : undefined,
    },
    {param: 'mysql_config',
      value: (request.mysqlConfig != null) ? marshalHealthCheckMysqlConfig(request.mysqlConfig, defaults)
      : undefined,
    },
    {param: 'pgsql_config',
      value: (request.pgsqlConfig != null) ? marshalHealthCheckPgsqlConfig(request.pgsqlConfig, defaults)
      : undefined,
    },
    {param: 'ldap_config',
      value: (request.ldapConfig != null) ? marshalHealthCheckLdapConfig(request.ldapConfig, defaults)
      : undefined,
    },
    {param: 'redis_config',
      value: (request.redisConfig != null) ? marshalHealthCheckRedisConfig(request.redisConfig, defaults)
      : undefined,
    },
    {param: 'http_config',
      value: (request.httpConfig != null) ? marshalHealthCheckHttpConfig(request.httpConfig, defaults)
      : undefined,
    },
    {param: 'https_config',
      value: (request.httpsConfig != null) ? marshalHealthCheckHttpsConfig(request.httpsConfig, defaults)
      : undefined,
    },
  ]),
})

export const marshalUpdateIpRequest = (
  request: UpdateIpRequest,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  lb_id: request.lbId,
  reverse: request.reverse,
  tags: request.tags,
})

export const marshalUpdateLbRequest = (
  request: UpdateLbRequest,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  description: request.description,
  name: request.name,
  ssl_compatibility_level: request.sslCompatibilityLevel,
  tags: request.tags,
})

export const marshalUpdateRouteRequest = (
  request: UpdateRouteRequest,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  backend_id: request.backendId,
  match: ((request.match != null) ?  marshalRouteMatch(request.match, defaults): undefined),
})

export const marshalUpdateSubscriberRequest = (
  request: UpdateSubscriberRequest,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  name: request.name,  
  ...resolveOneOf([
    {param: 'email_config',
      value: (request.emailConfig != null) ? marshalSubscriberEmailConfig(request.emailConfig, defaults)
      : undefined,
    },
    {param: 'webhook_config',
      value: (request.webhookConfig != null) ? marshalSubscriberWebhookConfig(request.webhookConfig, defaults)
      : undefined,
    },
  ]),
})

export const marshalZonedApiAddBackendServersRequest = (
  request: ZonedApiAddBackendServersRequest,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  server_ip: request.serverIp,
})

export const marshalZonedApiAttachIpamIPRequest = (
  request: ZonedApiAttachIpamIPRequest,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  ipam_ip_ids: request.ipamIpIds,
})

export const marshalZonedApiAttachPrivateNetworkRequest = (
  request: ZonedApiAttachPrivateNetworkRequest,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  ipam_ids: request.ipamIds,
  private_network_id: request.privateNetworkId,  
  ...resolveOneOf([
    {param: 'static_config',
      value: (request.staticConfig != null) ? marshalPrivateNetworkStaticConfig(request.staticConfig, defaults)
      : undefined,
    },
    {param: 'dhcp_config',
      value: (request.dhcpConfig != null) ? marshalPrivateNetworkDHCPConfig(request.dhcpConfig, defaults)
      : undefined,
    },
    {param: 'ipam_config',
      value: (request.ipamConfig != null) ? marshalPrivateNetworkIpamConfig(request.ipamConfig, defaults)
      : undefined,
    },
  ]),
})

export const marshalZonedApiCreateAclRequest = (
  request: ZonedApiCreateAclRequest,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  action:  marshalAclAction(request.action, defaults),
  description: request.description,
  index: request.index,
  match: ((request.match != null) ?  marshalAclMatch(request.match, defaults): undefined),
  name: request.name || randomName('acl'),
})

export const marshalZonedApiCreateBackendRequest = (
  request: ZonedApiCreateBackendRequest,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  failover_host: request.failoverHost,
  forward_port: request.forwardPort,
  forward_port_algorithm: request.forwardPortAlgorithm,
  forward_protocol: request.forwardProtocol,
  health_check:  marshalHealthCheck(request.healthCheck, defaults),
  host: request.host,
  ignore_ssl_server_verify: request.ignoreSslServerVerify,
  max_connections: request.maxConnections,
  max_retries: request.maxRetries,
  name: request.name || randomName('lbb'),
  on_marked_down_action: request.onMarkedDownAction,
  proxy_protocol: request.proxyProtocol,
  redispatch_attempt_count: request.redispatchAttemptCount,
  send_proxy_v2: request.sendProxyV2,
  server_ip: request.serverIp,
  ssl_bridging: request.sslBridging,
  sticky_sessions: request.stickySessions,
  sticky_sessions_cookie_name: request.stickySessionsCookieName,
  timeout_connect: request.timeoutConnect,
  timeout_queue: request.timeoutQueue,
  timeout_server: request.timeoutServer,
  timeout_tunnel: request.timeoutTunnel,
})

export const marshalZonedApiCreateCertificateRequest = (
  request: ZonedApiCreateCertificateRequest,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  name: request.name || randomName('certificate'),  
  ...resolveOneOf([
    {param: 'letsencrypt',
      value: (request.letsencrypt != null) ? marshalCreateCertificateRequestLetsencryptConfig(request.letsencrypt, defaults)
      : undefined,
    },
    {param: 'custom_certificate',
      value: (request.customCertificate != null) ? marshalCreateCertificateRequestCustomCertificate(request.customCertificate, defaults)
      : undefined,
    },
  ]),
})

export const marshalZonedApiCreateFrontendRequest = (
  request: ZonedApiCreateFrontendRequest,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  backend_id: request.backendId,
  certificate_id: request.certificateId,
  certificate_ids: request.certificateIds,
  connection_rate_limit: request.connectionRateLimit,
  enable_access_logs: request.enableAccessLogs,
  enable_http3: request.enableHttp3,
  inbound_port: request.inboundPort,
  name: request.name || randomName('lbf'),
  timeout_client: request.timeoutClient,
})

export const marshalZonedApiCreateIpRequest = (
  request: ZonedApiCreateIpRequest,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  is_ipv6: request.isIpv6,
  reverse: request.reverse,
  tags: request.tags,  
  ...resolveOneOf([
    {default: defaults.defaultProjectId,param: 'project_id',
      value: request.projectId,
    },
    {default: defaults.defaultOrganizationId,param: 'organization_id',
      value: request.organizationId,
    },
  ]),
})

export const marshalZonedApiCreateLbRequest = (
  request: ZonedApiCreateLbRequest,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  assign_flexible_ip: request.assignFlexibleIp,
  assign_flexible_ipv6: request.assignFlexibleIpv6,
  description: request.description,
  ip_id: request.ipId,
  ip_ids: request.ipIds,
  ipam_ip_ids: request.ipamIpIds,
  name: request.name || randomName('lb'),
  ssl_compatibility_level: request.sslCompatibilityLevel,
  tags: request.tags,
  type: request.type,  
  ...resolveOneOf([
    {default: defaults.defaultProjectId,param: 'project_id',
      value: request.projectId,
    },
    {default: defaults.defaultOrganizationId,param: 'organization_id',
      value: request.organizationId,
    },
  ]),
})

export const marshalZonedApiCreateRouteRequest = (
  request: ZonedApiCreateRouteRequest,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  backend_id: request.backendId,
  frontend_id: request.frontendId,
  match: ((request.match != null) ?  marshalRouteMatch(request.match, defaults): undefined),
})

export const marshalZonedApiCreateSubscriberRequest = (
  request: ZonedApiCreateSubscriberRequest,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  name: request.name,  
  ...resolveOneOf([
    {default: defaults.defaultProjectId,param: 'project_id',
      value: request.projectId,
    },
    {default: defaults.defaultOrganizationId,param: 'organization_id',
      value: request.organizationId,
    },
  ]),  
  ...resolveOneOf([
    {param: 'email_config',
      value: (request.emailConfig != null) ? marshalSubscriberEmailConfig(request.emailConfig, defaults)
      : undefined,
    },
    {param: 'webhook_config',
      value: (request.webhookConfig != null) ? marshalSubscriberWebhookConfig(request.webhookConfig, defaults)
      : undefined,
    },
  ]),
})

export const marshalZonedApiDetachPrivateNetworkRequest = (
  request: ZonedApiDetachPrivateNetworkRequest,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  private_network_id: request.privateNetworkId,
})

export const marshalZonedApiMigrateLbRequest = (
  request: ZonedApiMigrateLbRequest,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  type: request.type,
})

export const marshalZonedApiMoveRegionalIpamIPRequest = (
  request: ZonedApiMoveRegionalIpamIPRequest,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  ipam_id: request.ipamId,
})

export const marshalZonedApiRemoveBackendServersRequest = (
  request: ZonedApiRemoveBackendServersRequest,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  server_ip: request.serverIp,
})

const marshalAclSpec = (
  request: AclSpec,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  action:  marshalAclAction(request.action, defaults),
  description: request.description,
  index: request.index,
  match: ((request.match != null) ?  marshalAclMatch(request.match, defaults): undefined),
  name: request.name,
})

export const marshalZonedApiSetAclsRequest = (
  request: ZonedApiSetAclsRequest,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  acls:  request.acls.map(elt => marshalAclSpec(elt, defaults)),
})

export const marshalZonedApiSetBackendServersRequest = (
  request: ZonedApiSetBackendServersRequest,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  server_ip: request.serverIp,
})

export const marshalZonedApiSubscribeToLbRequest = (
  request: ZonedApiSubscribeToLbRequest,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  subscriber_id: request.subscriberId,
})

export const marshalZonedApiUpdateAclRequest = (
  request: ZonedApiUpdateAclRequest,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  action:  marshalAclAction(request.action, defaults),
  description: request.description,
  index: request.index,
  match: ((request.match != null) ?  marshalAclMatch(request.match, defaults): undefined),
  name: request.name,
})

export const marshalZonedApiUpdateBackendRequest = (
  request: ZonedApiUpdateBackendRequest,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  failover_host: request.failoverHost,
  forward_port: request.forwardPort,
  forward_port_algorithm: request.forwardPortAlgorithm,
  forward_protocol: request.forwardProtocol,
  host: request.host,
  ignore_ssl_server_verify: request.ignoreSslServerVerify,
  max_connections: request.maxConnections,
  max_retries: request.maxRetries,
  name: request.name,
  on_marked_down_action: request.onMarkedDownAction,
  proxy_protocol: request.proxyProtocol,
  redispatch_attempt_count: request.redispatchAttemptCount,
  send_proxy_v2: request.sendProxyV2,
  ssl_bridging: request.sslBridging,
  sticky_sessions: request.stickySessions,
  sticky_sessions_cookie_name: request.stickySessionsCookieName,
  timeout_connect: request.timeoutConnect,
  timeout_queue: request.timeoutQueue,
  timeout_server: request.timeoutServer,
  timeout_tunnel: request.timeoutTunnel,
})

export const marshalZonedApiUpdateCertificateRequest = (
  request: ZonedApiUpdateCertificateRequest,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  name: request.name,
})

export const marshalZonedApiUpdateFrontendRequest = (
  request: ZonedApiUpdateFrontendRequest,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  backend_id: request.backendId,
  certificate_id: request.certificateId,
  certificate_ids: request.certificateIds,
  connection_rate_limit: request.connectionRateLimit,
  enable_access_logs: request.enableAccessLogs,
  enable_http3: request.enableHttp3,
  inbound_port: request.inboundPort,
  name: request.name,
  timeout_client: request.timeoutClient,
})

export const marshalZonedApiUpdateHealthCheckRequest = (
  request: ZonedApiUpdateHealthCheckRequest,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  check_delay: request.checkDelay,
  check_max_retries: request.checkMaxRetries,
  check_send_proxy: request.checkSendProxy,
  check_timeout: request.checkTimeout,
  port: request.port,
  transient_check_delay: request.transientCheckDelay,  
  ...resolveOneOf([
    {param: 'tcp_config',
      value: (request.tcpConfig != null) ? marshalHealthCheckTcpConfig(request.tcpConfig, defaults)
      : undefined,
    },
    {param: 'mysql_config',
      value: (request.mysqlConfig != null) ? marshalHealthCheckMysqlConfig(request.mysqlConfig, defaults)
      : undefined,
    },
    {param: 'pgsql_config',
      value: (request.pgsqlConfig != null) ? marshalHealthCheckPgsqlConfig(request.pgsqlConfig, defaults)
      : undefined,
    },
    {param: 'ldap_config',
      value: (request.ldapConfig != null) ? marshalHealthCheckLdapConfig(request.ldapConfig, defaults)
      : undefined,
    },
    {param: 'redis_config',
      value: (request.redisConfig != null) ? marshalHealthCheckRedisConfig(request.redisConfig, defaults)
      : undefined,
    },
    {param: 'http_config',
      value: (request.httpConfig != null) ? marshalHealthCheckHttpConfig(request.httpConfig, defaults)
      : undefined,
    },
    {param: 'https_config',
      value: (request.httpsConfig != null) ? marshalHealthCheckHttpsConfig(request.httpsConfig, defaults)
      : undefined,
    },
  ]),
})

export const marshalZonedApiUpdateIpRequest = (
  request: ZonedApiUpdateIpRequest,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  lb_id: request.lbId,
  reverse: request.reverse,
  tags: request.tags,
})

export const marshalZonedApiUpdateLbRequest = (
  request: ZonedApiUpdateLbRequest,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  description: request.description,
  name: request.name,
  ssl_compatibility_level: request.sslCompatibilityLevel,
  tags: request.tags,
})

export const marshalZonedApiUpdateRouteRequest = (
  request: ZonedApiUpdateRouteRequest,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  backend_id: request.backendId,
  match: ((request.match != null) ?  marshalRouteMatch(request.match, defaults): undefined),
})

export const marshalZonedApiUpdateSubscriberRequest = (
  request: ZonedApiUpdateSubscriberRequest,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  name: request.name,  
  ...resolveOneOf([
    {param: 'email_config',
      value: (request.emailConfig != null) ? marshalSubscriberEmailConfig(request.emailConfig, defaults)
      : undefined,
    },
    {param: 'webhook_config',
      value: (request.webhookConfig != null) ? marshalSubscriberWebhookConfig(request.webhookConfig, defaults)
      : undefined,
    },
  ]),
})
