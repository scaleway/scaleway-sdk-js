// This file was automatically generated. DO NOT EDIT.
// If you have any remark or suggestion do not hesitate to open an issue.
import type { Decimal, Money, ServiceInfo, Region as ScwRegion, ScwFile, TimeSeries, Zone as ScwZone} from '@scaleway/sdk-client'


export type DNSStageType =
  | 'unknown_type'
  | 'auto'
  | 'managed'
  | 'custom'

export type LbOriginError =
  | 'unknown'
  | 'timeout'
  | 'connection_refused'
  | 'tls_error'

export type ListBackendStagesRequestOrderBy =
  | 'created_at_asc'
  | 'created_at_desc'

export type ListCacheStagesRequestOrderBy =
  | 'created_at_asc'
  | 'created_at_desc'

export type ListDNSStagesRequestOrderBy =
  | 'created_at_asc'
  | 'created_at_desc'

export type ListPipelinesRequestOrderBy =
  | 'created_at_asc'
  | 'created_at_desc'
  | 'name_asc'
  | 'name_desc'

export type ListPipelinesWithStagesRequestOrderBy =
  | 'created_at_asc'
  | 'created_at_desc'
  | 'name_asc'
  | 'name_desc'

export type ListPurgeRequestsRequestOrderBy =
  | 'created_at_asc'
  | 'created_at_desc'

export type ListRouteStagesRequestOrderBy =
  | 'created_at_asc'
  | 'created_at_desc'

export type ListTLSStagesRequestOrderBy =
  | 'created_at_asc'
  | 'created_at_desc'

export type ListVPCEndpointsRequestOrderBy =
  | 'created_at_asc'
  | 'created_at_desc'
  | 'name_asc'
  | 'name_desc'

export type ListWafStagesRequestOrderBy =
  | 'created_at_asc'
  | 'created_at_desc'

export type PipelineErrorCode =
  | 'unknown_code'
  | 'dns_invalid_format'
  | 'dns_invalid_tld'
  | 'dns_forbidden_root_domain'
  | 'dns_forbidden_scw_cloud'
  | 'dns_domain_dont_exist'
  | 'dns_cname_dont_exist'
  | 'dns_cname_resolve'
  | 'dns_fqdn_already_exists'
  | 'dns_fqdn_already_in_use'
  | 'tls_cert_deleted'
  | 'tls_cert_disabled'
  | 'tls_cert_expired'
  | 'tls_cert_invalid_format'
  | 'tls_cert_missing'
  | 'tls_chain_order'
  | 'tls_key_invalid_format'
  | 'tls_key_missing'
  | 'tls_key_too_many'
  | 'tls_managed_domain_rate_limit'
  | 'tls_managed_internal'
  | 'tls_managed_unsupported'
  | 'tls_not_wildcard'
  | 'tls_pair_mismatch'
  | 'tls_root_inconsistent'
  | 'tls_root_incorrect'
  | 'tls_root_missing'
  | 'tls_san_mismatch'
  | 'tls_self_signed'
  | 'tls_caa_malfunction'
  | 'pipeline_invalid_workflow'
  | 'pipeline_missing_head_stage'
  | 'pipeline_websocket_limit'
  | 'pipeline_configuration_failed'

export type PipelineErrorSeverity =
  | 'unknown_severity'
  | 'warning'
  | 'critical'

export type PipelineErrorStage =
  | 'unknown_stage'
  | 'dns'
  | 'tls'
  | 'cache'
  | 'backend'

export type PipelineErrorType =
  | 'unknown_type'
  | 'runtime'
  | 'config'

export type PipelineStatus =
  | 'unknown_status'
  | 'ready'
  | 'error'
  | 'pending'
  | 'warning'
  | 'locked'

export type PlanName =
  | 'unknown_name'
  | 'starter'
  | 'professional'
  | 'advanced'

export type PurgeRequestStatus =
  | 'unknown_status'
  | 'done'
  | 'error'
  | 'pending'

export type RuleHttpMatchHostFilterHostFilterType =
  | 'unknown_host_filter'
  | 'regex'

export type RuleHttpMatchMethodFilter =
  | 'unknown_method_filter'
  | 'get'
  | 'post'
  | 'put'
  | 'patch'
  | 'delete'
  | 'head'
  | 'options'

export type RuleHttpMatchPathFilterPathFilterType =
  | 'unknown_path_filter'
  | 'regex'

export type ScalewayLbBackendConfigHealthCheckMode =
  | 'unknown_healthcheck'
  | 'tcp'
  | 'http'

export type SearchBackendStagesRequestOrderBy =
  | 'created_at_asc'
  | 'created_at_desc'

export type SearchRouteRulesRequestOrderBy =
  | 'created_at_asc'
  | 'created_at_desc'

export type SearchWafStagesRequestOrderBy =
  | 'created_at_asc'
  | 'created_at_desc'

export type StageStatus =
  | 'unknown_status'
  | 'inactive'
  | 'active'

export type WafStageMode =
  | 'unknown_mode'
  | 'disable'
  | 'log_only'
  | 'enable'

export interface ScalewayLb {
  /**
   * ID of the Load Balancer.
   */
  id: string
  /**
   * Zone of the Load Balancer.
   */
  zone: ScwZone
  /**
   * ID of the frontend linked to the Load Balancer.
   */
  frontendId: string
  /**
   * Defines whether the Load Balancer's frontend handles SSL connections.
   */
  isSsl?: boolean | null
  /**
   * Fully Qualified Domain Name (in the format subdomain.example.com) to use in HTTP requests sent towards your Load Balancer.
   */
  domainName?: string | null
  /**
   * Defines whether to forward websocket requests to the load balancer.
   */
  hasWebsocket?: boolean | null
  privateNetworkId?: string | null
}


export interface RuleHttpMatchHostFilter {
  hostFilterType: RuleHttpMatchHostFilterHostFilterType
  value: string
}


export interface RuleHttpMatchPathFilter {
  /**
   * Type of filter to match for the HTTP URL path. For now, all path filters must be written in regex and use the `regex` type.
   */
  pathFilterType: RuleHttpMatchPathFilterPathFilterType
  /**
   * Value to be matched for the HTTP URL path.
   */
  value: string
}


export interface ScalewayLbBackendConfig {
  /**
   * Load Balancer information.
   */
  lbs: ScalewayLb[]
  /**
   * Health check mode used to probe the Load Balancer to determine whether it is reachable (`tcp` or `http`). By default (`tcp`), health checks establish a TCP connection to the Load Balancer. In `http` mode, health checks send an HTTP request to the Load Balancer.
   */
  healthCheckMode: ScalewayLbBackendConfigHealthCheckMode
}


export interface ScalewayS3BackendConfig {
  /**
   * Name of the Bucket.
   */
  bucketName?: string | null
  /**
   * Region of the Bucket.
   */
  bucketRegion?: string | null
  /**
   * Defines whether the bucket website feature is enabled.
   */
  isWebsite?: boolean | null
}


export interface ScalewayServerlessContainerBackendConfig {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region: ScwRegion
  containerId: string
}


export interface ScalewayServerlessFunctionBackendConfig {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region: ScwRegion
  functionId: string
}


export interface PipelineError {
  stage: PipelineErrorStage
  code: PipelineErrorCode
  severity: PipelineErrorSeverity
  message: string
  type: PipelineErrorType
}


export interface TLSSecret {
  /**
   * ID of the Secret.
   */
  secretId: string
  /**
   * Region of the Secret.
   */
  region: ScwRegion
}


export interface WafExclusionRule {
  ruleId: number
}


export interface RuleHttpMatch {
  /**
   * HTTP methods to filter for. A request using any of these methods will be considered to match the rule. Possible values are `get`, `post`, `put`, `patch`, `delete`, `head`, `options`. All methods will match if none is provided.
   */
  methodFilters: RuleHttpMatchMethodFilter[]
  /**
   * HTTP URL path to filter for. A request whose path matches the given filter will be considered to match the rule. All paths will match if none is provided.
   */
  pathFilter?: RuleHttpMatchPathFilter | null
  /**
   * Host to filter for. A request whose host matches the given filter will be considered to match the rule. All hosts will match if none is provided.
   */
  hostFilter?: RuleHttpMatchHostFilter | null
}


export interface BackendStage {
  /**
   * ID of the backend stage.
   */
  id: string
  /**
   * Pipeline ID the backend stage belongs to.
   */
  pipelineId: string
  /**
   * Current status of the stage.
   */
  status: StageStatus
  /**
   * Date the backend stage was created.
   */
  createdAt?: Date | null
  /**
   * Date the backend stage was last updated.
   */
  updatedAt?: Date | null
  /**
   * Scaleway Object Storage origin bucket (S3) linked to the backend stage.
   *
   * One-of ('backendConfig'): at most one of 'scalewayS3', 'scalewayLb', 'scalewayServerlessContainer', 'scalewayServerlessFunction' could be set.
   */
  scalewayS3?: ScalewayS3BackendConfig | null
  /**
   * Scaleway Load Balancer origin linked to the backend stage.
   *
   * One-of ('backendConfig'): at most one of 'scalewayS3', 'scalewayLb', 'scalewayServerlessContainer', 'scalewayServerlessFunction' could be set.
   */
  scalewayLb?: ScalewayLbBackendConfig | null
  /**
   * Scaleway Serverless container origin linked to the backend stage.
   *
   * One-of ('backendConfig'): at most one of 'scalewayS3', 'scalewayLb', 'scalewayServerlessContainer', 'scalewayServerlessFunction' could be set.
   */
  scalewayServerlessContainer?: ScalewayServerlessContainerBackendConfig | null
  /**
   * Scaleway Serverless function origin linked to the backend stage.
   *
   * One-of ('backendConfig'): at most one of 'scalewayS3', 'scalewayLb', 'scalewayServerlessContainer', 'scalewayServerlessFunction' could be set.
   */
  scalewayServerlessFunction?: ScalewayServerlessFunctionBackendConfig | null
}


export interface CacheStage {
  /**
   * ID of the cache stage.
   */
  id: string
  /**
   * Pipeline ID the cache stage belongs to.
   */
  pipelineId: string
  /**
   * Time To Live (TTL) in seconds. Defines how long content is cached.
   */
  fallbackTtl?: string | null
  /**
   * Defines whether responses to requests with cookies must be stored in the cache.
   */
  includeCookies: boolean
  /**
   * Current status of the stage.
   */
  status: StageStatus
  /**
   * Date the cache stage was created.
   */
  createdAt?: Date | null
  /**
   * Date the cache stage was last updated.
   */
  updatedAt?: Date | null
  /**
   *
   * One-of ('next'): at most one of 'wafStageId', 'backendStageId', 'routeStageId' could be set.
   */
  wafStageId?: string | null
  /**
   * Backend stage ID the cache stage is linked to.
   *
   * One-of ('next'): at most one of 'wafStageId', 'backendStageId', 'routeStageId' could be set.
   */
  backendStageId?: string | null
  /**
   *
   * One-of ('next'): at most one of 'wafStageId', 'backendStageId', 'routeStageId' could be set.
   */
  routeStageId?: string | null
}


export interface DNSStage {
  /**
   * ID of the DNS stage.
   */
  id: string
  /**
   * Default Fully Qualified Domain Name provided for the Pipeline.
   */
  defaultFqdn: string
  defaultPrivateFqdn: string
  /**
   * Custom Fully Qualified Domain Names configured (only the first one is valid).
   */
  fqdns: string[]
  /**
   * Type of the stage.
   */
  type: DNSStageType
  /**
   * Pipeline ID the DNS stage belongs to.
   */
  pipelineId: string
  /**
   * Current status of the stage.
   */
  status: StageStatus
  /**
   * Date the DNS stage was created.
   */
  createdAt?: Date | null
  /**
   * Date the DNS stage was last updated.
   */
  updatedAt?: Date | null
  /**
   * TLS stage ID the DNS stage is linked to.
   *
   * One-of ('next'): at most one of 'tlsStageId', 'cacheStageId', 'backendStageId' could be set.
   */
  tlsStageId?: string | null
  /**
   * Cache stage ID the DNS stage is linked to.
   *
   * One-of ('next'): at most one of 'tlsStageId', 'cacheStageId', 'backendStageId' could be set.
   */
  cacheStageId?: string | null
  /**
   * Backend stage ID the DNS stage is linked to.
   *
   * One-of ('next'): at most one of 'tlsStageId', 'cacheStageId', 'backendStageId' could be set.
   */
  backendStageId?: string | null
  /**
   * Support of wildcard (subdomains) for the given domain (a wildcard certificate is required to make it work). Requires a Professional plan or above.
   */
  wildcardDomain: boolean
  /**
   * Fully Qualified Domain Names are accessible exclusively within the VPC.
   */
  fullPrivate: boolean
}


export interface Pipeline {
  /**
   * ID of the pipeline.
   */
  id: string
  /**
   * Name of the pipeline.
   */
  name: string
  /**
   * Description of the pipeline.
   */
  description: string
  /**
   * Status of the pipeline.
   */
  status: PipelineStatus
  /**
   * Errors of the pipeline.
   */
  errors: PipelineError[]
  /**
   * Project ID of the pipeline.
   */
  projectId: string
  /**
   * Organization ID of the pipeline.
   */
  organizationId: string
  /**
   * Date the pipeline was created.
   */
  createdAt?: Date | null
  /**
   * Date the pipeline was last updated.
   */
  updatedAt?: Date | null
  vpcEndpointIds: string[]
}


export interface RouteStage {
  /**
   * ID of the route stage.
   */
  id: string
  /**
   * Pipeline ID the route stage belongs to.
   */
  pipelineId: string
  /**
   * ID of the WAF stage HTTP requests should be forwarded to when no rules are matched.
   *
   * One-of ('next'): at most one of 'wafStageId', 'backendStageId' could be set.
   */
  wafStageId?: string | null
  /**
   * ID of the backend stage HTTP requests should be forwarded to when no rules are matched.
   *
   * One-of ('next'): at most one of 'wafStageId', 'backendStageId' could be set.
   */
  backendStageId?: string | null
  /**
   * Current status of the stage.
   */
  status: StageStatus
  /**
   * Date the route stage was created.
   */
  createdAt?: Date | null
  /**
   * Date the route stage was last updated.
   */
  updatedAt?: Date | null
}


export interface TLSStage {
  /**
   * ID of the TLS stage.
   */
  id: string
  /**
   * Secret (from Scaleway Secret Manager) containing your custom certificate.
   */
  secrets: TLSSecret[]
  /**
   * True when Scaleway generates and manages a Let's Encrypt certificate for the TLS stage/custom endpoint.
   */
  managedCertificate: boolean
  /**
   * Pipeline ID the TLS stage belongs to.
   */
  pipelineId: string
  /**
   * Expiration date of the certificate.
   */
  certificateExpiresAt?: Date | null
  /**
   * Current status of the stage.
   */
  status: StageStatus
  /**
   * Date the TLS stage was created.
   */
  createdAt?: Date | null
  /**
   * Date the TLS stage was last updated.
   */
  updatedAt?: Date | null
  /**
   * Cache stage ID the TLS stage is linked to.
   *
   * One-of ('next'): at most one of 'cacheStageId', 'backendStageId', 'wafStageId', 'routeStageId' could be set.
   */
  cacheStageId?: string | null
  /**
   * Backend stage ID the TLS stage is linked to.
   *
   * One-of ('next'): at most one of 'cacheStageId', 'backendStageId', 'wafStageId', 'routeStageId' could be set.
   */
  backendStageId?: string | null
  /**
   *
   * One-of ('next'): at most one of 'cacheStageId', 'backendStageId', 'wafStageId', 'routeStageId' could be set.
   */
  wafStageId?: string | null
  /**
   *
   * One-of ('next'): at most one of 'cacheStageId', 'backendStageId', 'wafStageId', 'routeStageId' could be set.
   */
  routeStageId?: string | null
}


export interface WafStage {
  /**
   * ID of the WAF stage.
   */
  id: string
  /**
   * Pipeline ID the WAF stage belongs to.
   */
  pipelineId: string
  /**
   * Mode defining WAF behavior (`disable`/`log_only`/`enable`).
   */
  mode: WafStageMode
  /**
   * Sensitivity level (`1`,`2`,`3`,`4`) to use when classifying requests as malicious. With a high level, requests are more likely to be classed as malicious, and false positives are expected. With a lower level, requests are more likely to be classed as benign.
   */
  paranoiaLevel: number
  /**
   * Current status of the stage.
   */
  status: StageStatus
  /**
   * Date the WAF stage was created.
   */
  createdAt?: Date | null
  /**
   * Date the WAF stage was last updated.
   */
  updatedAt?: Date | null
  /**
   * ID of the backend stage to forward requests to after the WAF stage.
   *
   * One-of ('next'): at most one of 'backendStageId' could be set.
   */
  backendStageId?: string | null
  /**
   * List of OWASP® CRS rule IDs excluded from WAF.
   */
  exclusionRules: WafExclusionRule[]
}


export interface SetRouteRulesRequestRouteRule {
  /**
   * Rule condition to be matched. Requests matching the condition defined here will be directly forwarded to the backend specified by the `backend_stage_id` or `waf_stage_id` fields. Requests that do not match will be checked by the next rule's condition.
   *
   * One-of ('match'): at most one of 'ruleHttpMatch' could be set.
   */
  ruleHttpMatch?: RuleHttpMatch | null
  /**
   * ID of the backend stage that requests matching the rule should be forwarded to.
   *
   * One-of ('next'): at most one of 'backendStageId', 'wafStageId' could be set.
   */
  backendStageId?: string | null
  /**
   * ID of the WAF stage that requests matching the rule should be forwarded to.
   *
   * One-of ('next'): at most one of 'backendStageId', 'wafStageId' could be set.
   */
  wafStageId?: string | null
}


export interface RouteRule {
  /**
   * Rule condition to be matched. Requests matching the condition defined here will be directly forwarded to the backend specified by the `backend_stage_id` or `waf_stage_id` fields. Requests that do not match will be checked by the next rule's condition.
   *
   * One-of ('match'): at most one of 'ruleHttpMatch' could be set.
   */
  ruleHttpMatch?: RuleHttpMatch | null
  /**
   * ID of the backend stage that requests matching the rule should be forwarded to.
   *
   * One-of ('next'): at most one of 'backendStageId', 'wafStageId' could be set.
   */
  backendStageId?: string | null
  /**
   * Position of the rule which determines the order of processing within the route stage.
   */
  position: number
  /**
   * Route stage ID the route rule belongs to.
   */
  routeStageId: string
  /**
   * ID of the WAF stage that requests matching the rule should be forwarded to.
   *
   * One-of ('next'): at most one of 'backendStageId', 'wafStageId' could be set.
   */
  wafStageId?: string | null
}


export interface CheckPEMChainRequestSecretChain {
  secretId: string
  secretRegion: string
}


export interface WafExclusionRules {
  rules: WafExclusionRule[]
}


export interface PlanDetails {
  /**
   * Subscription plan name.
   */
  planName: PlanName
  /**
   * Amount of egress data from cache included in subscription plan.
   */
  packageGb: number
  /**
   * Number of pipelines included in subscription plan.
   */
  pipelineLimit: number
  /**
   * Number of WAF requests included in subscription plan.
   */
  wafRequests: number
  /**
   * Number of backends per pipeline included in subscription plan.
   */
  backendLimit: number
  /**
   * Support of wildcard subdomains for the customized domain.
   */
  wildcardDomain: boolean
}


export interface PlanUsageDetails {
  /**
   * Cost to date (this month) for the corresponding Edge Services subscription plan.
   */
  planCost?: Money | null
}


export interface HeadStageResponseHeadStage {
  /**
   *
   * One-of ('head'): at most one of 'dnsStageId' could be set.
   */
  dnsStageId?: string | null
}


export interface ListHeadStagesResponseHeadStage {
  /**
   *
   * One-of ('head'): at most one of 'dnsStageId' could be set.
   */
  dnsStageId?: string | null
}


export interface Node {
  ip: string
}


export interface PipelineStages {
  pipeline?: Pipeline | null
  dnsStages: DNSStage[]
  tlsStages: TLSStage[]
  cacheStages: CacheStage[]
  backendStages: BackendStage[]
  wafStages: WafStage[]
  routeStages: RouteStage[]
}


export interface PurgeRequest {
  /**
   * ID of the purge request.
   */
  id: string
  /**
   * Pipeline ID the purge request belongs to.
   */
  pipelineId: string
  /**
   * Status of the purge request.
   */
  status: PurgeRequestStatus
  /**
   * List of asserts to purge.
   *
   * One-of ('target'): at most one of 'assets', 'all' could be set.
   */
  assets?: string[] | null
  /**
   * Defines whether to purge all content.
   *
   * One-of ('target'): at most one of 'assets', 'all' could be set.
   */
  all?: boolean | null
  /**
   * Date the purge request was created.
   */
  createdAt?: Date | null
  /**
   * Date the purge request was last updated.
   */
  updatedAt?: Date | null
}


export interface VPCEndpoint {
  /**
   * The VPC Endpoint ID.
   */
  id: string
  /**
   * Project ID of the VPC Endpoint.
   */
  projectId: string
  /**
   * Zone of the VPC Endpoint.
   */
  region: ScwRegion
  /**
   * Private Network ID of the VPC Endpoint.
   */
  privateNetworkId: string
  /**
   * Date the VPC Endpoint was created.
   */
  createdAt?: Date | null
  /**
   * Date the VPC Endpoint was last updated.
   */
  updatedAt?: Date | null
}


export interface SetHeadStageRequestAddNewHeadStage {
  newStageId: string
}


export interface SetHeadStageRequestRemoveHeadStage {
  removeStageId: string
}


export interface SetHeadStageRequestSwapHeadStage {
  newStageId: string
  currentStageId: string
}


export interface TLSSecretsConfig {
  /**
   * Secret information (from Secret Manager).
   */
  tlsSecrets: TLSSecret[]
}


export type AddRouteRulesRequest = {
  /**
   * ID of the route stage to update.
   */
  routeStageId: string
  /**
   * List of rules to be checked against every HTTP request. The first matching rule will forward the request to its specified backend stage. If no rules are matched, the request is forwarded to the stage defined by `waf_stage_id` or `backend_stage_id`.
   */
  routeRules?: SetRouteRulesRequestRouteRule[] | null
  /**
   * Add rules after the given position.
   *
   * One-of ('position'): at most one of 'afterPosition', 'beforePosition' could be set.
   */
  afterPosition?: number | null
  /**
   * Add rules before the given position.
   *
   * One-of ('position'): at most one of 'afterPosition', 'beforePosition' could be set.
   */
  beforePosition?: number | null
}


export interface AddRouteRulesResponse {
  /**
   * List of rules to be checked against every HTTP request. The first matching rule will forward the request to its specified backend stage. If no rules are matched, the request is forwarded to the stage defined by `waf_stage_id` or `backend_stage_id`.
   */
  routeRules: RouteRule[]
}


export type CheckDomainRequest = {
  projectId?: string | null
  fqdn: string
  cname: string
}


export interface CheckDomainResponse {
  isValid: boolean
}


export type CheckLbOriginRequest = {
  lb?: ScalewayLb | null
}


export interface CheckLbOriginResponse {
  isValid: boolean
  errorType: LbOriginError
}


export type CheckPEMChainRequest = {
  projectId?: string | null
  fqdn: string
  /**
   *
   * One-of ('chain'): at most one of 'secret', 'raw' could be set.
   */
  secret?: CheckPEMChainRequestSecretChain | null
  /**
   *
   * One-of ('chain'): at most one of 'secret', 'raw' could be set.
   */
  raw?: string | null
}


export interface CheckPEMChainResponse {
  isValid: boolean
}


export type CreateBackendStageRequest = {
  /**
   * Pipeline ID the Backend stage belongs to.
   */
  pipelineId: string
  /**
   * Scaleway Object Storage origin bucket (S3) linked to the backend stage.
   *
   * One-of ('backendConfig'): at most one of 'scalewayS3', 'scalewayLb', 'scalewayServerlessContainer', 'scalewayServerlessFunction' could be set.
   */
  scalewayS3?: ScalewayS3BackendConfig | null
  /**
   * Scaleway Load Balancer origin linked to the backend stage.
   *
   * One-of ('backendConfig'): at most one of 'scalewayS3', 'scalewayLb', 'scalewayServerlessContainer', 'scalewayServerlessFunction' could be set.
   */
  scalewayLb?: ScalewayLbBackendConfig | null
  /**
   * Scaleway Serverless container origin linked to the backend stage.
   *
   * One-of ('backendConfig'): at most one of 'scalewayS3', 'scalewayLb', 'scalewayServerlessContainer', 'scalewayServerlessFunction' could be set.
   */
  scalewayServerlessContainer?: ScalewayServerlessContainerBackendConfig | null
  /**
   * Scaleway Serverless function origin linked to the backend stage.
   *
   * One-of ('backendConfig'): at most one of 'scalewayS3', 'scalewayLb', 'scalewayServerlessContainer', 'scalewayServerlessFunction' could be set.
   */
  scalewayServerlessFunction?: ScalewayServerlessFunctionBackendConfig | null
}


export type CreateCacheStageRequest = {
  /**
   * Pipeline ID the Cache stage belongs to.
   */
  pipelineId: string
  /**
   * Time To Live (TTL) in seconds. Defines how long content is cached.
   */
  fallbackTtl?: string | null
  /**
   * Defines whether responses to requests with cookies must be stored in the cache.
   */
  includeCookies?: boolean | null
  /**
   * Backend stage ID the cache stage will be linked to.
   *
   * One-of ('next'): at most one of 'backendStageId', 'wafStageId', 'routeStageId' could be set.
   */
  backendStageId?: string | null
  /**
   *
   * One-of ('next'): at most one of 'backendStageId', 'wafStageId', 'routeStageId' could be set.
   */
  wafStageId?: string | null
  /**
   *
   * One-of ('next'): at most one of 'backendStageId', 'wafStageId', 'routeStageId' could be set.
   */
  routeStageId?: string | null
}


export type CreateDNSStageRequest = {
  /**
   * Pipeline ID the DNS stage belongs to.
   */
  pipelineId: string
  /**
   * Custom Fully Qualified Domain Name to be configured (only 1 FQDN can be setup for now).
   */
  fqdns?: string[] | null
  /**
   * TLS stage ID the DNS stage will be linked to.
   *
   * One-of ('next'): at most one of 'tlsStageId', 'cacheStageId', 'backendStageId' could be set.
   */
  tlsStageId?: string | null
  /**
   * Cache stage ID the DNS stage will be linked to.
   *
   * One-of ('next'): at most one of 'tlsStageId', 'cacheStageId', 'backendStageId' could be set.
   */
  cacheStageId?: string | null
  /**
   * Backend stage ID the DNS stage will be linked to.
   *
   * One-of ('next'): at most one of 'tlsStageId', 'cacheStageId', 'backendStageId' could be set.
   */
  backendStageId?: string | null
  /**
   * Support of wildcard (subdomains) for the given domain (a wildcard certificate is required to make it work). Requires a Professional plan or above.
   */
  wildcardDomain?: boolean | null
  /**
   * When true, Fully Qualified Domain Names are accessible exclusively within the VPC.
   */
  fullPrivate?: boolean | null
}


export type CreatePipelineRequest = {
  /**
   * Project ID in which the pipeline will be created.
   */
  projectId?: string | null
  /**
   * Name of the pipeline.
   */
  name: string
  /**
   * Description of the pipeline.
   */
  description: string
}


export type CreatePurgeRequestRequest = {
  /**
   * Pipeline ID in which the purge request will be created.
   */
  pipelineId: string
  /**
   * List of asserts to purge.
   *
   * One-of ('target'): at most one of 'assets', 'all' could be set.
   */
  assets?: string[] | null
  /**
   * Defines whether to purge all content.
   *
   * One-of ('target'): at most one of 'assets', 'all' could be set.
   */
  all?: boolean | null
}


export type CreateRouteStageRequest = {
  /**
   * Pipeline ID the route stage belongs to.
   */
  pipelineId: string
  /**
   * ID of the WAF stage HTTP requests should be forwarded to when no rules are matched.
   *
   * One-of ('next'): at most one of 'wafStageId', 'backendStageId' could be set.
   */
  wafStageId?: string | null
  /**
   * ID of the backend stage HTTP requests should be forwarded to when no rules are matched.
   *
   * One-of ('next'): at most one of 'wafStageId', 'backendStageId' could be set.
   */
  backendStageId?: string | null
}


export type CreateTLSStageRequest = {
  /**
   * Pipeline ID the TLS stage belongs to.
   */
  pipelineId: string
  /**
   * Secret (from Scaleway Secret Manager) containing your custom certificate.
   */
  secrets?: TLSSecret[] | null
  /**
   * True when Scaleway generates and manages a Let's Encrypt certificate for the TLS stage/custom endpoint.
   */
  managedCertificate?: boolean | null
  /**
   * Cache stage ID the TLS stage will be linked to.
   *
   * One-of ('next'): at most one of 'cacheStageId', 'backendStageId', 'routeStageId', 'wafStageId' could be set.
   */
  cacheStageId?: string | null
  /**
   * Backend stage ID the TLS stage will be linked to.
   *
   * One-of ('next'): at most one of 'cacheStageId', 'backendStageId', 'routeStageId', 'wafStageId' could be set.
   */
  backendStageId?: string | null
  /**
   *
   * One-of ('next'): at most one of 'cacheStageId', 'backendStageId', 'routeStageId', 'wafStageId' could be set.
   */
  routeStageId?: string | null
  /**
   *
   * One-of ('next'): at most one of 'cacheStageId', 'backendStageId', 'routeStageId', 'wafStageId' could be set.
   */
  wafStageId?: string | null
}


export type CreateVPCEndpointRequest = {
  /**
   * Project ID of the VPC Endpoint.
   */
  projectId?: string | null
  /**
   * Zone of the VPC Endpoint.
   */
  region?: ScwRegion | null
  /**
   * Private Network ID of the VPC Endpoint.
   */
  privateNetworkId: string
}


export type CreateWafStageRequest = {
  /**
   * Pipeline ID the WAF stage belongs to.
   */
  pipelineId: string
  /**
   * Mode defining WAF behavior (`disable`/`log_only`/`enable`).
   */
  mode?: WafStageMode | null
  /**
   * Sensitivity level (`1`,`2`,`3`,`4`) to use when classifying requests as malicious. With a high level, requests are more likely to be classed as malicious, and false positives are expected. With a lower level, requests are more likely to be classed as benign.
   */
  paranoiaLevel: number
  /**
   * List of OWASP® CRS rule IDs excluded from WAF.
   */
  exclusionRules?: WafExclusionRules | null
  /**
   * ID of the backend stage to forward requests to after the WAF stage.
   *
   * One-of ('next'): at most one of 'backendStageId' could be set.
   */
  backendStageId?: string | null
}


export type DeleteBackendStageRequest = {
  /**
   * ID of the backend stage to delete.
   */
  backendStageId: string
}


export type DeleteCacheStageRequest = {
  /**
   * ID of the cache stage to delete.
   */
  cacheStageId: string
}


export type DeleteCurrentPlanRequest = {
  projectId?: string | null
}


export type DeleteDNSStageRequest = {
  /**
   * ID of the DNS stage to delete.
   */
  dnsStageId: string
}


export type DeletePipelineRequest = {
  /**
   * ID of the pipeline to delete.
   */
  pipelineId: string
}


export type DeleteRouteStageRequest = {
  /**
   * ID of the route stage to delete.
   */
  routeStageId: string
}


export type DeleteTLSStageRequest = {
  /**
   * ID of the TLS stage to delete.
   */
  tlsStageId: string
}


export type DeleteVPCEndpointRequest = {
  /**
   * The VPC Endpoint ID.
   */
  vpcEndpointId: string
}


export type DeleteWafStageRequest = {
  /**
   * ID of the WAF stage to delete.
   */
  wafStageId: string
}


export type GetBackendStageRequest = {
  /**
   * ID of the requested backend stage.
   */
  backendStageId: string
}


export type GetBillingRequest = {
  projectId?: string | null
}


export interface GetBillingResponse {
  /**
   * Information on the currently-selected, active Edge Services subscription plan.
   */
  currentPlan?: PlanDetails | null
  /**
   * Cost to date (this month) for Edge Service subscription plans. This comprises the pro-rata cost of the current subscription plan, and any previous subscription plans that were active earlier in the month.
   */
  planCost?: Money | null
  /**
   * Total number of pipelines currently configured.
   */
  pipelineNumber: number
  /**
   * Cost to date (this month) of pipelines not included in the subscription plans.
   */
  extraPipelinesCost?: Money | null
  /**
   * Total amount of data egressed from the cache in gigabytes from the beginning of the month, for the active subscription plan.
   */
  currentPlanCacheUsage: number
  /**
   * Total amount of extra data egressed from cache in gigabytes from the beginning of the month, not included in the subscription plans.
   */
  extraCacheUsage: number
  /**
   * Cost to date (this month) of the data egressed from the cache that is not included in the subscription plans.
   */
  extraCacheCost?: Money | null
  /**
   * Total number of requests processed by the WAF since the beginning of the current month, for the active subscription plan.
   */
  currentPlanWafUsage: number
  /**
   * Total number of extra requests processed by the WAF from the beginning of the month, not included in the subscription plans.
   */
  extraWafUsage: number
  /**
   * Cost to date (this month) of the extra requests processed by the WAF that were not included in the subscription plans.
   */
  extraWafCost?: Money | null
  /**
   * Cost of activating WAF add-on (where subscription plan does not include WAF).
   */
  wafAddOn?: Money | null
  /**
   * Detailed costs and usage for all Edge Services subscription plans that were activated during the month.
   */
  plansUsageDetails: Record<string, PlanUsageDetails>
  /**
   * Total cost to date (this month) of all Edge Services resources including active subscription plan, previously active plans, extra pipelines and extra egress cache data.
   */
  totalCost?: Money | null
}


export type GetCacheStageRequest = {
  /**
   * ID of the requested cache stage.
   */
  cacheStageId: string
}


export type GetCurrentPlanRequest = {
  projectId?: string | null
}


export type GetDNSStageRequest = {
  /**
   * ID of the requested DNS stage.
   */
  dnsStageId: string
}


export type GetPipelineRequest = {
  /**
   * ID of the requested pipeline.
   */
  pipelineId: string
}


export type GetPurgeRequestRequest = {
  /**
   * ID of the requested purge request.
   */
  purgeRequestId: string
}


export type GetRouteStageRequest = {
  /**
   * ID of the requested route stage.
   */
  routeStageId: string
}


export type GetTLSStageRequest = {
  /**
   * ID of the requested TLS stage.
   */
  tlsStageId: string
}


export type GetVPCEndpointRequest = {
  /**
   * The VPC Endpoint ID.
   */
  vpcEndpointId: string
}


export type GetWafStageRequest = {
  /**
   * ID of the requested WAF stage.
   */
  wafStageId: string
}


export interface HeadStageResponse {
  /**
   * Modified or created head stage.
   */
  headStage?: HeadStageResponseHeadStage | null
}


export type ListBackendStagesRequest = {
  /**
   * Pipeline ID to filter for. Only backend stages from this pipeline will be returned.
   */
  pipelineId: string
  /**
   * Sort order of backend stages in the response.
   */
  orderBy?: ListBackendStagesRequestOrderBy | null
  /**
   * Page number to return, from the paginated results.
   */
  page?: number | null
  /**
   * Number of backend stages to return per page.
   */
  pageSize?: number | null
  /**
   * Bucket name to filter for. Only backend stages from this Bucket will be returned.
   */
  bucketName?: string | null
  /**
   * Bucket region to filter for. Only backend stages with buckets in this region will be returned.
   */
  bucketRegion?: string | null
  /**
   * Load Balancer ID to filter for. Only backend stages with this Load Balancer will be returned.
   */
  lbId?: string | null
}


export interface ListBackendStagesResponse {
  /**
   * Paginated list of backend stages.
   */
  stages: BackendStage[]
  /**
   * Count of all backend stages matching the requested criteria.
   */
  totalCount: number
}


export type ListCacheStagesRequest = {
  /**
   * Pipeline ID to filter for. Only cache stages from this pipeline will be returned.
   */
  pipelineId: string
  /**
   * Sort order of cache stages in the response.
   */
  orderBy?: ListCacheStagesRequestOrderBy | null
  /**
   * Page number to return, from the paginated results.
   */
  page?: number | null
  /**
   * Number of cache stages to return per page.
   */
  pageSize?: number | null
}


export interface ListCacheStagesResponse {
  /**
   * Paginated list of cache stages.
   */
  stages: CacheStage[]
  /**
   * Count of all cache stages matching the requested criteria.
   */
  totalCount: number
}


export type ListDNSStagesRequest = {
  /**
   * Pipeline ID to filter for. Only DNS stages from this pipeline will be returned.
   */
  pipelineId: string
  /**
   * Sort order of DNS stages in the response.
   */
  orderBy?: ListDNSStagesRequestOrderBy | null
  /**
   * Page number to return, from the paginated results.
   */
  page?: number | null
  /**
   * Number of DNS stages to return per page.
   */
  pageSize?: number | null
  /**
   * Fully Qualified Domain Name to filter for (in the format subdomain.example.com). Only DNS stages with this FQDN will be returned.
   */
  fqdn?: string | null
}


export interface ListDNSStagesResponse {
  /**
   * Paginated list of DNS stages.
   */
  stages: DNSStage[]
  /**
   * Count of all DNS stages matching the requested criteria.
   */
  totalCount: number
}


export type ListHeadStagesRequest = {
  /**
   * ID of the pipeline to update.
   */
  pipelineId: string
  /**
   * Page number to return, from the paginated results.
   */
  page?: number | null
  /**
   * Number of head stages to return per page.
   */
  pageSize?: number | null
}


export interface ListHeadStagesResponse {
  /**
   * Number of head stages to return per page.
   */
  headStages: ListHeadStagesResponseHeadStage[]
  /**
   * Count of all head stages matching the requested pipeline_id.
   */
  totalCount: number
}


export interface ListNodesResponse {
  nodes: Node[]
  totalCount: number
}


export type ListPipelinesRequest = {
  /**
   * Sort order of pipelines in the response.
   */
  orderBy?: ListPipelinesRequestOrderBy | null
  /**
   * Page number to return, from the paginated results.
   */
  page?: number | null
  /**
   * Number of pipelines to return per page.
   */
  pageSize?: number | null
  /**
   * Pipeline name to filter for. Only pipelines with this string within their name will be returned.
   */
  name?: string | null
  /**
   * Organization ID to filter for. Only pipelines from this Organization will be returned.
   */
  organizationId?: string | null
  /**
   * Project ID to filter for. Only pipelines from this Project will be returned.
   */
  projectId?: string | null
  /**
   * Filter on backend stage. Only pipelines with a Load Balancer origin will be returned.
   */
  hasBackendStageLb?: boolean | null
}


export interface ListPipelinesResponse {
  /**
   * Paginated list of pipelines.
   */
  pipelines: Pipeline[]
  /**
   * Count of all pipelines matching the requested criteria.
   */
  totalCount: number
}


export type ListPipelinesWithStagesRequest = {
  orderBy?: ListPipelinesWithStagesRequestOrderBy | null
  page?: number | null
  pageSize?: number | null
  name?: string | null
  organizationId?: string | null
  projectId?: string | null
}


export interface ListPipelinesWithStagesResponse {
  pipelines: PipelineStages[]
  totalCount: number
}


export interface ListPlansResponse {
  totalCount: number
  plans: PlanDetails[]
}


export type ListPurgeRequestsRequest = {
  /**
   * Sort order of purge requests in the response.
   */
  orderBy?: ListPurgeRequestsRequestOrderBy | null
  /**
   * Page number to return, from the paginated results.
   */
  page?: number | null
  /**
   * Number of purge requests to return per page.
   */
  pageSize?: number | null
  /**
   * Organization ID to filter for. Only purge requests from this Organization will be returned.
   */
  organizationId?: string | null
  /**
   * Project ID to filter for. Only purge requests from this Project will be returned.
   */
  projectId?: string | null
  /**
   * Pipeline ID to filter for. Only purge requests from this pipeline will be returned.
   */
  pipelineId?: string | null
}


export interface ListPurgeRequestsResponse {
  /**
   * Paginated list of purge requests.
   */
  purgeRequests: PurgeRequest[]
  /**
   * Count of all purge requests matching the requested criteria.
   */
  totalCount: number
}


export type ListRouteRulesRequest = {
  /**
   * Route stage ID to filter for. Only route rules from this route stage will be returned.
   */
  routeStageId: string
}


export interface ListRouteRulesResponse {
  /**
   * List of rules to be checked against every HTTP request. The first matching rule will forward the request to its specified backend stage. If no rules are matched, the request is forwarded to the stage defined by `waf_stage_id` or `backend_stage_id`.
   */
  routeRules: RouteRule[]
  /**
   * Count of all route rules matching the requested criteria.
   */
  totalCount: number
}


export type ListRouteStagesRequest = {
  /**
   * Pipeline ID to filter for. Only route stages from this pipeline will be returned.
   */
  pipelineId: string
  /**
   * Sort order of route stages in the response.
   */
  orderBy?: ListRouteStagesRequestOrderBy | null
  /**
   * Page number to return, from the paginated results.
   */
  page?: number | null
  /**
   * Number of route stages to return per page.
   */
  pageSize?: number | null
}


export interface ListRouteStagesResponse {
  /**
   * Paginated list of summarized route stages.
   */
  stages: RouteStage[]
  /**
   * Count of all route stages matching the requested criteria.
   */
  totalCount: number
}


export type ListTLSStagesRequest = {
  /**
   * Pipeline ID to filter for. Only TLS stages from this pipeline will be returned.
   */
  pipelineId: string
  /**
   * Sort order of TLS stages in the response.
   */
  orderBy?: ListTLSStagesRequestOrderBy | null
  /**
   * Page number to return, from the paginated results.
   */
  page?: number | null
  /**
   * Number of TLS stages to return per page.
   */
  pageSize?: number | null
  /**
   * Secret ID to filter for. Only TLS stages with this Secret ID will be returned.
   */
  secretId?: string | null
  /**
   * Secret region to filter for. Only TLS stages with a Secret in this region will be returned.
   */
  secretRegion?: string | null
}


export interface ListTLSStagesResponse {
  /**
   * Paginated list of TLS stages.
   */
  stages: TLSStage[]
  /**
   * Count of all TLS stages matching the requested criteria.
   */
  totalCount: number
}


export type ListVPCEndpointsRequest = {
  /**
   * Sort order of VPC Endpoints in the response.
   */
  orderBy?: ListVPCEndpointsRequestOrderBy | null
  /**
   * Page number to return, from the paginated results.
   */
  page?: number | null
  /**
   * Number of VPC Endpoints to return per page.
   */
  pageSize?: number | null
  /**
   * Project ID to filter for. Only VPC Endpoints from this project will be returned.
   */
  projectId?: string | null
  /**
   * Organization ID to filter for. Only VPC Endpoints from this Organization will be returned.
   */
  organizationId?: string | null
}


export interface ListVPCEndpointsResponse {
  /**
   * Paginated list of VPC Endpoints.
   */
  vpcEndpoints: VPCEndpoint[]
  /**
   * Count of all VPC Endpoints matching the requested criteria.
   */
  totalCount: number
}


export type ListWafStagesRequest = {
  /**
   * Pipeline ID to filter for. Only WAF stages from this pipeline will be returned.
   */
  pipelineId: string
  /**
   * Sort order of WAF stages in the response.
   */
  orderBy?: ListWafStagesRequestOrderBy | null
  /**
   * Page number to return, from the paginated results.
   */
  page?: number | null
  /**
   * Number of WAF stages to return per page.
   */
  pageSize?: number | null
}


export interface ListWafStagesResponse {
  /**
   * Paginated list of WAF stages.
   */
  stages: WafStage[]
  /**
   * Count of all WAF stages matching the requested criteria.
   */
  totalCount: number
}


export interface Plan {
  planName: PlanName
}


export type SearchBackendStagesRequest = {
  orderBy?: SearchBackendStagesRequestOrderBy | null
  page?: number | null
  pageSize?: number | null
  projectId?: string | null
  bucketName?: string | null
  bucketRegion?: string | null
  lbId?: string | null
}


export type SearchRouteRulesRequest = {
  orderBy?: SearchRouteRulesRequestOrderBy | null
  page?: number | null
  pageSize?: number | null
  organizationId?: string | null
  projectId?: string | null
}


export type SearchWafStagesRequest = {
  orderBy?: SearchWafStagesRequestOrderBy | null
  page?: number | null
  pageSize?: number | null
  projectId?: string | null
}


export type SelectPlanRequest = {
  projectId?: string | null
  planName?: PlanName | null
}


export type SetHeadStageRequest = {
  /**
   * ID of the pipeline to update.
   */
  pipelineId: string
  /**
   * Add a new head stage.
   *
   * One-of ('action'): at most one of 'addNewHeadStage', 'removeHeadStage', 'swapHeadStage' could be set.
   */
  addNewHeadStage?: SetHeadStageRequestAddNewHeadStage | null
  /**
   * Remove a head stage.
   *
   * One-of ('action'): at most one of 'addNewHeadStage', 'removeHeadStage', 'swapHeadStage' could be set.
   */
  removeHeadStage?: SetHeadStageRequestRemoveHeadStage | null
  /**
   * Replace a head stage with a new one.
   *
   * One-of ('action'): at most one of 'addNewHeadStage', 'removeHeadStage', 'swapHeadStage' could be set.
   */
  swapHeadStage?: SetHeadStageRequestSwapHeadStage | null
}


export type SetPipelineVPCEndpointsRequest = {
  /**
   * Pipeline ID for which VPC Endpoints must be set.
   */
  pipelineId: string
  /**
   * List of VPC Endpoints to attach.
   */
  vpcEndpointIds?: string[] | null
}


export interface SetPipelineVPCEndpointsResponse {
  /**
   * Pipeline ID.
   */
  pipelineId: string
  /**
   * List of VPC Endpoints for the given Pipeline ID.
   */
  vpcEndpoints: VPCEndpoint[]
  /**
   * Count of all VPC Endpoints for the given Pipeline ID.
   */
  totalCount: number
}


export type SetRouteRulesRequest = {
  /**
   * ID of the route stage to update.
   */
  routeStageId: string
  /**
   * List of rules to be checked against every HTTP request. The first matching rule will forward the request to its specified backend stage. If no rules are matched, the request is forwarded to the stage defined by `waf_stage_id` or `backend_stage_id`.
   */
  routeRules?: SetRouteRulesRequestRouteRule[] | null
}


export interface SetRouteRulesResponse {
  /**
   * List of rules to be checked against every HTTP request. The first matching rule will forward the request to its specified backend stage. If no rules are matched, the request is forwarded to the stage defined by `waf_stage_id` or `backend_stage_id`.
   */
  routeRules: RouteRule[]
}


export type UpdateBackendStageRequest = {
  /**
   * ID of the backend stage to update.
   */
  backendStageId: string
  /**
   * Scaleway Object Storage origin bucket (S3) linked to the backend stage.
   *
   * One-of ('backendConfig'): at most one of 'scalewayS3', 'scalewayLb', 'scalewayServerlessContainer', 'scalewayServerlessFunction' could be set.
   */
  scalewayS3?: ScalewayS3BackendConfig | null
  /**
   * Scaleway Load Balancer origin linked to the backend stage.
   *
   * One-of ('backendConfig'): at most one of 'scalewayS3', 'scalewayLb', 'scalewayServerlessContainer', 'scalewayServerlessFunction' could be set.
   */
  scalewayLb?: ScalewayLbBackendConfig | null
  /**
   * Scaleway Serverless container origin linked to the backend stage.
   *
   * One-of ('backendConfig'): at most one of 'scalewayS3', 'scalewayLb', 'scalewayServerlessContainer', 'scalewayServerlessFunction' could be set.
   */
  scalewayServerlessContainer?: ScalewayServerlessContainerBackendConfig | null
  /**
   * Scaleway Serverless function origin linked to the backend stage.
   *
   * One-of ('backendConfig'): at most one of 'scalewayS3', 'scalewayLb', 'scalewayServerlessContainer', 'scalewayServerlessFunction' could be set.
   */
  scalewayServerlessFunction?: ScalewayServerlessFunctionBackendConfig | null
  /**
   * Pipeline ID the Backend stage belongs to.
   */
  pipelineId: string
}


export type UpdateCacheStageRequest = {
  /**
   * ID of the cache stage to update.
   */
  cacheStageId: string
  /**
   * Time To Live (TTL) in seconds. Defines how long content is cached.
   */
  fallbackTtl?: string | null
  /**
   * Defines whether responses to requests with cookies must be stored in the cache.
   */
  includeCookies?: boolean | null
  /**
   * Backend stage ID the cache stage will be linked to.
   *
   * One-of ('next'): at most one of 'backendStageId', 'wafStageId', 'routeStageId' could be set.
   */
  backendStageId?: string | null
  /**
   *
   * One-of ('next'): at most one of 'backendStageId', 'wafStageId', 'routeStageId' could be set.
   */
  wafStageId?: string | null
  /**
   *
   * One-of ('next'): at most one of 'backendStageId', 'wafStageId', 'routeStageId' could be set.
   */
  routeStageId?: string | null
}


export type UpdateDNSStageRequest = {
  /**
   * ID of the DNS stage to update.
   */
  dnsStageId: string
  /**
   * Custom Fully Qualified Domain Name to be configured (only 1 FQDN can be setup for now).
   */
  fqdns?: string[] | null
  /**
   * TLS stage ID the DNS stage will be linked to.
   *
   * One-of ('next'): at most one of 'tlsStageId', 'cacheStageId', 'backendStageId' could be set.
   */
  tlsStageId?: string | null
  /**
   * Cache stage ID the DNS stage will be linked to.
   *
   * One-of ('next'): at most one of 'tlsStageId', 'cacheStageId', 'backendStageId' could be set.
   */
  cacheStageId?: string | null
  /**
   * Backend stage ID the DNS stage will be linked to.
   *
   * One-of ('next'): at most one of 'tlsStageId', 'cacheStageId', 'backendStageId' could be set.
   */
  backendStageId?: string | null
  /**
   * Support of wildcard (subdomains) for the given domain (a wildcard certificate is required to make it work). Requires a Professional plan or above.
   */
  wildcardDomain?: boolean | null
  /**
   * When true, Fully Qualified Domain Names are accessible exclusively within the VPC.
   */
  fullPrivate?: boolean | null
}


export type UpdatePipelineRequest = {
  /**
   * ID of the pipeline to update.
   */
  pipelineId: string
  /**
   * Name of the pipeline.
   */
  name?: string | null
  /**
   * Description of the pipeline.
   */
  description?: string | null
}


export type UpdateRouteStageRequest = {
  /**
   * ID of the route stage to update.
   */
  routeStageId: string
  /**
   * ID of the WAF stage HTTP requests should be forwarded to when no rules are matched.
   *
   * One-of ('next'): at most one of 'wafStageId', 'backendStageId' could be set.
   */
  wafStageId?: string | null
  /**
   * ID of the backend stage HTTP requests should be forwarded to when no rules are matched.
   *
   * One-of ('next'): at most one of 'wafStageId', 'backendStageId' could be set.
   */
  backendStageId?: string | null
}


export type UpdateTLSStageRequest = {
  /**
   * ID of the TLS stage to update.
   */
  tlsStageId: string
  /**
   * Secret (from Scaleway Secret-Manager) containing your custom certificate.
   */
  tlsSecretsConfig?: TLSSecretsConfig | null
  /**
   * True when Scaleway generates and manages a Let's Encrypt certificate for the TLS stage/custom endpoint.
   */
  managedCertificate?: boolean | null
  /**
   * Cache stage ID the TLS stage will be linked to.
   *
   * One-of ('next'): at most one of 'cacheStageId', 'backendStageId', 'routeStageId', 'wafStageId' could be set.
   */
  cacheStageId?: string | null
  /**
   * Backend stage ID the TLS stage will be linked to.
   *
   * One-of ('next'): at most one of 'cacheStageId', 'backendStageId', 'routeStageId', 'wafStageId' could be set.
   */
  backendStageId?: string | null
  /**
   *
   * One-of ('next'): at most one of 'cacheStageId', 'backendStageId', 'routeStageId', 'wafStageId' could be set.
   */
  routeStageId?: string | null
  /**
   *
   * One-of ('next'): at most one of 'cacheStageId', 'backendStageId', 'routeStageId', 'wafStageId' could be set.
   */
  wafStageId?: string | null
}


export type UpdateWafStageRequest = {
  /**
   * ID of the WAF stage to update.
   */
  wafStageId: string
  /**
   * Mode defining WAF behavior (`disable`/`log_only`/`enable`).
   */
  mode?: WafStageMode | null
  /**
   * Sensitivity level (`1`,`2`,`3`,`4`) to use when classifying requests as malicious. With a high level, requests are more likely to be classed as malicious, and false positives are expected. With a lower level, requests are more likely to be classed as benign.
   */
  paranoiaLevel?: number | null
  /**
   * List of OWASP® CRS rule IDs excluded from WAF.
   */
  exclusionRules?: WafExclusionRules | null
  /**
   * ID of the backend stage to forward requests to after the WAF stage.
   *
   * One-of ('next'): at most one of 'backendStageId' could be set.
   */
  backendStageId?: string | null
}


