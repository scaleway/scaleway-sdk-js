// This file was automatically generated. DO NOT EDIT.
// If you have any remark or suggestion do not hesitate to open an issue.
import type { Decimal, Money, ServiceInfo, Region as ScwRegion, ScwFile, TimeSeries, Zone as ScwZone} from '@scaleway/sdk-client'


export type AlertState =
  | 'unknown_state'
  | 'inactive'
  | 'pending'
  | 'firing'

export type AlertStatus =
  | 'unknown_status'
  | 'enabled'
  | 'disabled'
  | 'enabling'
  | 'disabling'

export type DataSourceOrigin =
  | 'unknown_origin'
  | 'scaleway'
  | 'external'
  | 'custom'

export type DataSourceType =
  | 'unknown_type'
  | 'metrics'
  | 'logs'
  | 'traces'

export type ExporterStatus =
  | 'unknown_status'
  | 'creating'
  | 'ready'
  | 'error'
  | 'idle'

export type GrafanaUserRole =
  | 'unknown_role'
  | 'editor'
  | 'viewer'

export type ListDataSourcesRequestOrderBy =
  | 'created_at_asc'
  | 'created_at_desc'
  | 'name_asc'
  | 'name_desc'
  | 'type_asc'
  | 'type_desc'

export type ListExportersRequestOrderBy =
  | 'created_at_asc'
  | 'created_at_desc'
  | 'name_asc'
  | 'name_desc'

export type ListGrafanaUsersRequestOrderBy =
  | 'login_asc'
  | 'login_desc'

export type ListPlansRequestOrderBy =
  | 'name_asc'
  | 'name_desc'

export type ListProductsRequestOrderBy =
  | 'created_at_asc'
  | 'created_at_desc'
  | 'display_name_asc'
  | 'display_name_desc'
  | 'family_name_asc'
  | 'family_name_desc'

export type ListTokensRequestOrderBy =
  | 'created_at_asc'
  | 'created_at_desc'
  | 'name_asc'
  | 'name_desc'

export type PlanName =
  | 'unknown_name'
  | 'free'
  | 'premium'
  | 'custom'

export type TokenScope =
  | 'unknown_scope'
  | 'read_only_metrics'
  | 'write_only_metrics'
  | 'full_access_metrics_rules'
  | 'read_only_logs'
  | 'write_only_logs'
  | 'full_access_logs_rules'
  | 'full_access_alert_manager'
  | 'read_only_traces'
  | 'write_only_traces'

export type UsageUnit =
  | 'unknown_unit'
  | 'bytes'
  | 'samples'

/**
 * Structure for additional data relative to preconfigured alerts.
 */
export interface PreconfiguredAlertData {
  /**
   * ID of the preconfigured rule if the alert is preconfigured.
   */
  preconfiguredRuleId: string
  /**
   * Human readable name of the alert.
   */
  displayName: string
  /**
   * Human readable description of the alert.
   */
  displayDescription: string
  /**
   * Product associated with the alert.
   */
  productName: string
  /**
   * Family of the product associated with the alert.
   */
  productFamily: string
}


export interface ContactPointEmail {
  to: string
}


/**
 * Limits of a logs data source.
 */
export interface DataSourceLogsLimits {
  /**
   * Ingestion rate limit in bytes per second. Value must be between 1000000 (1 MB/s) and 64000000 (64 MB/s). Defaults to 4194304 (about 4.19 MB/s) at creation.
   */
  ingestionRateLimitBytesPerSecond?: number | null
}


/**
 * Limits of a metrics data source.
 */
export interface DataSourceMetricsLimits {
  /**
   * Ingestion rate limit in samples per second. Value must be between 10000 and 1000000. Defaults to 25000 at creation.
   */
  ingestionRateLimitSamplesPerSecond?: number | null
  /**
   * Maximum number of active series. Value must be between 100000 and 10000000. Defaults to 1000000 at creation.
   */
  maxSeries?: number | null
}


/**
 * Limits of a traces data source.
 */
export interface DataSourceTracesLimits {
  /**
   * Ingestion rate limit in bytes per second. Value must be between 1000000 (1 MB/s) and 64000000 (64 MB/s). Defaults to 15000000 (15 MB/s) at creation.
   */
  ingestionRateLimitBytesPerSecond?: number | null
}


export interface ExporterDatadogDestination {
  apiKey?: string | null
  endpoint?: string | null
}


export interface ExporterOTLPDestination {
  endpoint: string
  headers: Record<string, string>
}


/**
 * Allowed range and default value of a data source limit.
 */
export interface GetConfigResponseBounds {
  /**
   * Minimum allowed value.
   */
  minValue: number
  /**
   * Maximum allowed value.
   */
  maxValue: number
  /**
   * Value applied to a data source that does not set the limit.
   */
  defaultValue: number
}


export interface GetConfigResponseRetention {
  minDays: number
  maxDays: number
  defaultDays: number
}


export interface RulesCount {
  /**
   * ID of the data source.
   */
  dataSourceId: string
  /**
   * Name of the data source.
   */
  dataSourceName: string
  /**
   * Total count of rules associated with this data source.
   */
  rulesCount: number
}


/**
 * Structure representing an alert.
 */
export interface Alert {
  /**
   * The region in which the alert is defined.
   */
  region: ScwRegion
  /**
   * Indicates if the alert is preconfigured or custom.
   */
  preconfigured: boolean
  /**
   * Name of the alert.
   */
  name: string
  /**
   * Rule defining the alert condition.
   */
  rule: string
  /**
   * Duration for which the alert must be active before firing. The format of this duration follows the prometheus duration format.
   */
  duration: string
  /**
   * Indicates if the alert is enabled, enabling, disabled or disabling. Preconfigured alerts can have any of these values, whereas custom alerts can only have the status "enabled".
   */
  ruleStatus: AlertStatus
  /**
   * Current state of the alert. Possible states are `inactive`, `pending`, and `firing`.
   */
  state?: AlertState | null
  /**
   * Annotations for the alert, used to provide additional information about the alert.
   */
  annotations: Record<string, string>
  /**
   * Contains additional data for preconfigured alerts, such as the rule ID, display name, and description. Only present if the alert is preconfigured.
   */
  preconfiguredData?: PreconfiguredAlertData | null
  /**
   * ID of the data source containing the alert rule.
   */
  dataSourceId: string
}


/**
 * Contact point.
 */
export interface ContactPoint {
  /**
   * Email address to send alerts to.
   *
   * One-of ('configuration'): at most one of 'email' could be set.
   */
  email?: ContactPointEmail | null
  /**
   * Region.
   */
  region: ScwRegion
  /**
   * Send an email notification when an alert is marked as resolved.
   */
  sendResolvedNotifications: boolean
}


/**
 * Data source.
 */
export interface DataSource {
  /**
   * ID of the data source.
   */
  id: string
  /**
   * ID of the Project the data source belongs to.
   */
  projectId: string
  /**
   * Data source name.
   */
  name: string
  /**
   * Data source URL.
   */
  url: string
  /**
   * Data source type.
   */
  type: DataSourceType
  /**
   * Data source origin.
   */
  origin: DataSourceOrigin
  /**
   * Date the data source was created.
   */
  createdAt?: Date | null
  /**
   * Date the data source was last updated.
   */
  updatedAt?: Date | null
  /**
   * Indicates whether the data source is synchronized with Grafana.
   */
  synchronizedWithGrafana: boolean
  /**
   * Duration for which the data will be retained in the data source.
   */
  retentionDays: number
  /**
   * Region of the data source.
   */
  region: ScwRegion
  /**
   * Usage of the month in bytes.
   */
  currentMonthUsage?: number | null
  /**
   * The SRN of the data-source.
   */
  srn: string
  /**
   * Limits applied to the metrics data source, including the default values of the limits not set.
   *
   * One-of ('limits'): at most one of 'metricsLimits', 'logsLimits', 'tracesLimits' could be set.
   */
  metricsLimits?: DataSourceMetricsLimits | null
  /**
   * Limits applied to the logs data source, including the default values of the limits not set.
   *
   * One-of ('limits'): at most one of 'metricsLimits', 'logsLimits', 'tracesLimits' could be set.
   */
  logsLimits?: DataSourceLogsLimits | null
  /**
   * Limits applied to the traces data source, including the default values of the limits not set.
   *
   * One-of ('limits'): at most one of 'metricsLimits', 'logsLimits', 'tracesLimits' could be set.
   */
  tracesLimits?: DataSourceTracesLimits | null
}


/**
 * Data exporter.
 */
export interface Exporter {
  /**
   * ID of the data export.
   */
  id: string
  /**
   * Name of the data export.
   */
  name: string
  /**
   * Description of the data export.
   */
  description: string
  /**
   * ID of the data source linked to the data export.
   */
  datasourceId: string
  /**
   * Datadog destination configuration for the data export.
   *
   * One-of ('destination'): at most one of 'datadogDestination', 'otlpDestination' could be set.
   */
  datadogDestination?: ExporterDatadogDestination | null
  /**
   * OTLP destination configuration for the data export.
   *
   * One-of ('destination'): at most one of 'datadogDestination', 'otlpDestination' could be set.
   */
  otlpDestination?: ExporterOTLPDestination | null
  /**
   * Status of the data export.
   */
  status: ExporterStatus
  /**
   * List of Scaleway products name exported by the data export.
   */
  exportedProducts: string[]
  /**
   * A timestamp of the creation date of the data export.
   */
  createdAt?: Date | null
  /**
   * A timestamp of the last update date of the data export.
   */
  updatedAt?: Date | null
  /**
   * The region in which the export is located.
   */
  region: ScwRegion
  /**
   * The SRN of the exporter.
   */
  srn: string
}


/**
 * Grafana dashboard.
 */
export interface GrafanaProductDashboard {
  /**
   * Dashboard name.
   */
  name: string
  /**
   * Dashboard title.
   */
  title: string
  /**
   * Dashboard URL.
   */
  url: string
  /**
   * Dashboard tags.
   */
  tags: string[]
  /**
   * Dashboard variables.
   */
  variables: string[]
}


/**
 * Grafana user.
 */
export interface GrafanaUser {
  /**
   * ID of the Grafana user.
   */
  id: number
  /**
   * Username of the Grafana user.
   */
  login: string
  /**
   * Role assigned to the Grafana user.
   */
  role: GrafanaUserRole
  /**
   * Grafana user's password.
   */
  password?: string | null
}


/**
 * Type of pricing plan.
 */
export interface Plan {
  /**
   * Name of a given pricing plan.
   */
  name: PlanName
  /**
   * Interval of time during which Scaleway's Cockpit keeps your metrics.
   */
  retentionMetricsInterval?: string | null
  /**
   * Interval of time during which Scaleway's Cockpit keeps your logs.
   */
  retentionLogsInterval?: string | null
  /**
   * Interval of time during which Scaleway's Cockpit keeps your traces.
   */
  retentionTracesInterval?: string | null
  /**
   * Ingestion price in cents for 1 million samples.
   */
  sampleIngestionPrice: number
  /**
   * Ingestion price in cents for 1 GB of logs.
   */
  logsIngestionPrice: number
  /**
   * Ingestion price in cents for 1 GB of traces.
   */
  tracesIngestionPrice: number
  /**
   * Retention price in euros per month.
   */
  monthlyPrice: number
}


/**
 * Scaleway product that sends metrics and/or logs to Cockpit.
 */
export interface Product {
  /**
   * Name of the product.
   */
  name: string
  /**
   * Display name of the product.
   */
  displayName: string
  /**
   * Name of the family the product belongs to.
   */
  familyName: string
  /**
   * List of resource types of the product in Mimir/Loki.
   */
  resourceTypes: string[]
  /**
   * List of available_metrics for this product.
   */
  availableMetrics: string[]
}


/**
 * Token.
 */
export interface Token {
  /**
   * ID of the token.
   */
  id: string
  /**
   * ID of the Project the token belongs to.
   */
  projectId: string
  /**
   * Name of the token.
   */
  name: string
  /**
   * Token creation date.
   */
  createdAt?: Date | null
  /**
   * Token last modification date.
   */
  updatedAt?: Date | null
  /**
   * Token permission scopes.
   */
  scopes: TokenScope[]
  /**
   * Token secret key.
   */
  secretKey?: string | null
  /**
   * Regions where the token is located.
   */
  region: ScwRegion
}


/**
 * Data source usage.
 */
export interface Usage {
  /**
   * ID of the data source.
   */
  dataSourceId?: string | null
  /**
   * ID of the Project the data source belongs to.
   */
  projectId: string
  /**
   * Origin of the data source.
   */
  dataSourceOrigin: DataSourceOrigin
  /**
   * Type of the data source.
   */
  dataSourceType: DataSourceType
  /**
   * Unit of the data source usage.
   */
  unit: UsageUnit
  /**
   * Interval for the data source usage.
   */
  interval?: string | null
  /**
   * Data source usage for the given interval.
   */
  quantityOverInterval: number
  /**
   * Region of the data source usage.
   */
  region: ScwRegion
}


/**
 * Alert manager information.
 */
export interface AlertManager {
  /**
   * ID of the project.
   */
  projectId: string
  /**
   * Alert manager URL.
   */
  alertManagerUrl?: string | null
  /**
   * The Alert manager is enabled.
   */
  alertManagerEnabled: boolean
  /**
   * Managed alerts are enabled.
   */
  managedAlertsEnabled: boolean
  /**
   * Regions where the Alert manager is enabled.
   */
  region: ScwRegion
  /**
   * The SRN of the alert-manager.
   */
  srn: string
}


/**
 * Output returned when alert rules are disabled.
 */
export interface DisableAlertRulesResponse {
  /**
   * Only newly disabled rules are listed. Rules that were already disabled are not returned in the output.
   */
  disabledRuleIds: string[]
}


/**
 * Output returned when alert rules are enabled.
 */
export interface EnableAlertRulesResponse {
  /**
   * Only newly enabled rules are listed. Rules that were already enabled are not returned in the output.
   */
  enabledRuleIds: string[]
}


/**
 * Cockpit configuration.
 */
export interface GetConfigResponse {
  /**
   * Custom metrics retention configuration.
   */
  customMetricsRetention?: GetConfigResponseRetention | null
  /**
   * Custom logs retention configuration.
   */
  customLogsRetention?: GetConfigResponseRetention | null
  /**
   * Custom traces retention configuration.
   */
  customTracesRetention?: GetConfigResponseRetention | null
  /**
   * Scaleway metrics retention configuration.
   */
  productMetricsRetention?: GetConfigResponseRetention | null
  /**
   * Scaleway logs retention configuration.
   */
  productLogsRetention?: GetConfigResponseRetention | null
  /**
   * Bounds of the custom metrics ingestion rate limit, in samples per second.
   */
  customMetricsIngestionRateLimitSamplesPerSecond?: GetConfigResponseBounds | null
  /**
   * Bounds of the custom metrics maximum number of active series.
   */
  customMetricsMaxSeries?: GetConfigResponseBounds | null
  /**
   * Bounds of the custom logs ingestion rate limit, in bytes per second.
   */
  customLogsIngestionRateLimitBytesPerSecond?: GetConfigResponseBounds | null
  /**
   * Bounds of the custom traces ingestion rate limit, in bytes per second.
   */
  customTracesIngestionRateLimitBytesPerSecond?: GetConfigResponseBounds | null
}


export interface GetRulesCountResponse {
  /**
   * Total count of rules grouped by data source.
   */
  rulesCountByDatasource: RulesCount[]
  /**
   * Total count of preconfigured rules.
   */
  preconfiguredRulesCount: number
  /**
   * Total count of custom rules.
   */
  customRulesCount: number
}


/**
 * Create a Grafana user.
 */
export type GlobalApiCreateGrafanaUserRequest = {
  /**
   * ID of the Project in which to create the Grafana user.
   */
  projectId?: string | null
  /**
   * Username of the Grafana user. Note that the `admin` username is not available for creation.
   */
  login: string
  /**
   * Role assigned to the Grafana user.
   */
  role?: GrafanaUserRole | null
}


/**
 * Delete a Grafana user.
 */
export type GlobalApiDeleteGrafanaUserRequest = {
  /**
   * ID of the Grafana user.
   */
  grafanaUserId: number
  /**
   * ID of the Project to target.
   */
  projectId?: string | null
}


/**
 * Retrieve a pricing plan for the given Project.
 */
export type GlobalApiGetCurrentPlanRequest = {
  /**
   * ID of the Project.
   */
  projectId?: string | null
}


/**
 * Retrieve a specific dashboard.
 */
export type GlobalApiGetGrafanaProductDashboardRequest = {
  /**
   * Name of the dashboard.
   */
  dashboardName: string
  /**
   * ID of the Project the dashboard belongs to.
   */
  projectId?: string | null
}


/**
 * Request a Grafana.
 */
export type GlobalApiGetGrafanaRequest = {
  /**
   * ID of the Project.
   */
  projectId?: string | null
}


/**
 * Retrieve a list of available product dashboards.
 */
export type GlobalApiListGrafanaProductDashboardsRequest = {
  /**
   * ID of the Project to target.
   */
  projectId?: string | null
  /**
   * Page number.
   */
  page?: number | null
  /**
   * Page size.
   */
  pageSize?: number | null
  /**
   * Tags to filter for.
   */
  tags?: string[] | null
}


/**
 * List all Grafana users.
 */
export type GlobalApiListGrafanaUsersRequest = {
  /**
   * Page number.
   */
  page?: number | null
  /**
   * Page size.
   */
  pageSize?: number | null
  /**
   * Order of the Grafana users.
   */
  orderBy?: ListGrafanaUsersRequestOrderBy | null
  /**
   * ID of the Project to target.
   */
  projectId?: string | null
}


/**
 * Retrieve a list of available pricing plans.
 */
export type GlobalApiListPlansRequest = {
  /**
   * Page number.
   */
  page?: number | null
  /**
   * Page size.
   */
  pageSize?: number | null
  orderBy?: ListPlansRequestOrderBy | null
}


/**
 * Reset a Grafana user's password.
 */
export type GlobalApiResetGrafanaUserPasswordRequest = {
  /**
   * ID of the Grafana user.
   */
  grafanaUserId: number
  /**
   * ID of the Project to target.
   */
  projectId?: string | null
}


/**
 * Select a specific pricing plan.
 */
export type GlobalApiSelectPlanRequest = {
  /**
   * ID of the Project.
   */
  projectId?: string | null
  /**
   * Name of the pricing plan.
   */
  planName?: PlanName | null
}


/**
 * Trigger the synchronization of all data sources created in the relevant regions.
 */
export type GlobalApiSyncGrafanaDataSourcesRequest = {
  /**
   * ID of the Project to target.
   */
  projectId?: string | null
}


/**
 * Grafana user.
 */
export interface Grafana {
  /**
   * URL to access your Cockpit's Grafana.
   */
  grafanaUrl: string
  /**
   * ID of the project.
   */
  projectId: string
  /**
   * Grafana org id.
   */
  grafanaOrgId: number
  /**
   * The SRN of the grafana.
   */
  srn: string
}


/**
 * Retrieve a list of alerts matching the request.
 */
export interface ListAlertsResponse {
  /**
   * Total count of alerts matching the request.
   */
  totalCount: number
  /**
   * List of alerts matching the applied filters.
   */
  alerts: Alert[]
}


/**
 * Response returned when listing contact points.
 */
export interface ListContactPointsResponse {
  /**
   * Total count of contact points associated with the default receiver.
   */
  totalCount: number
  /**
   * List of contact points associated with the default receiver.
   */
  contactPoints: ContactPoint[]
  /**
   * Indicates whether the Alert manager has other receivers than the default one.
   */
  hasAdditionalReceivers: boolean
  /**
   * Indicates whether there are unmanaged contact points on the default receiver.
   */
  hasAdditionalContactPoints: boolean
}


/**
 * Response returned when listing data sources.
 */
export interface ListDataSourcesResponse {
  /**
   * Total count of data sources matching the request.
   */
  totalCount: number
  /**
   * Data sources matching the request within the pagination.
   */
  dataSources: DataSource[]
}


/**
 * Response returned when listing data exports.
 */
export interface ListExportersResponse {
  /**
   * Total count of data exports matching the request.
   */
  totalCount: number
  /**
   * Data exports matching the request within the pagination.
   */
  exporters: Exporter[]
}


/**
 * Output returned when listing dashboards.
 */
export interface ListGrafanaProductDashboardsResponse {
  /**
   * Total count of Grafana dashboards.
   */
  totalCount: number
  /**
   * Grafana dashboards information.
   */
  dashboards: GrafanaProductDashboard[]
}


/**
 * Output returned when listing Grafana users.
 */
export interface ListGrafanaUsersResponse {
  /**
   * Total count of Grafana users.
   */
  totalCount: number
  /**
   * Grafana users information.
   */
  grafanaUsers: GrafanaUser[]
}


/**
 * Output returned when listing pricing plans.
 */
export interface ListPlansResponse {
  /**
   * Total count of available pricing plans.
   */
  totalCount: number
  /**
   * Plan types information.
   */
  plans: Plan[]
}


/**
 * Response returned when listing Scaleway products.
 */
export interface ListProductsResponse {
  /**
   * List of Scaleway products that send metrics and/or logs to Cockpit.
   */
  productsList: Product[]
  /**
   * Total count of products matching the request.
   */
  totalCount: number
}


/**
 * Response returned when listing tokens.
 */
export interface ListTokensResponse {
  /**
   * Total count of tokens matching the request.
   */
  totalCount: number
  /**
   * Tokens matching the request within the pagination.
   */
  tokens: Token[]
}


/**
 * Create a contact point.
 */
export type RegionalApiCreateContactPointRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * ID of the Project to create the contact point in.
   */
  projectId?: string | null
  /**
   * Email address of the contact point to create.
   *
   * One-of ('configuration'): at most one of 'email' could be set.
   */
  email?: ContactPointEmail | null
  /**
   * Send an email notification when an alert is marked as resolved.
   */
  sendResolvedNotifications?: boolean | null
}


/**
 * Create a data source.
 */
export type RegionalApiCreateDataSourceRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * ID of the Project the data source belongs to.
   */
  projectId?: string | null
  /**
   * Data source name.
   */
  name: string
  /**
   * Data source type.
   */
  type: DataSourceType
  /**
   * Default values are 31 days for metrics, 7 days for logs and traces.
   */
  retentionDays?: number | null
  /**
   * Limits of the data source. Only allowed for a metrics data source. A limit not set gets its default value (see GetConfig).
   *
   * One-of ('limits'): at most one of 'metricsLimits', 'logsLimits', 'tracesLimits' could be set.
   */
  metricsLimits?: DataSourceMetricsLimits | null
  /**
   * Limits of the data source. Only allowed for a logs data source. A limit not set gets its default value (see GetConfig).
   *
   * One-of ('limits'): at most one of 'metricsLimits', 'logsLimits', 'tracesLimits' could be set.
   */
  logsLimits?: DataSourceLogsLimits | null
  /**
   * Limits of the data source. Only allowed for a traces data source. A limit not set gets its default value (see GetConfig).
   *
   * One-of ('limits'): at most one of 'metricsLimits', 'logsLimits', 'tracesLimits' could be set.
   */
  tracesLimits?: DataSourceTracesLimits | null
}


/**
 * Create a data export.
 */
export type RegionalApiCreateExporterRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * ID of the data source linked to the data export.
   */
  datasourceId: string
  /**
   * Datadog destination configuration for the data export.
   *
   * One-of ('destination'): at most one of 'datadogDestination', 'otlpDestination' could be set.
   */
  datadogDestination?: ExporterDatadogDestination | null
  /**
   * OTLP destination configuration for the data export.
   *
   * One-of ('destination'): at most one of 'datadogDestination', 'otlpDestination' could be set.
   */
  otlpDestination?: ExporterOTLPDestination | null
  /**
   * To include all products in your data export, you can use an array containing "all"
You can retrieve the complete list of product names using the `ListProducts` endpoint.
   */
  exportedProducts: string[]
  /**
   * Name of the data export.
   */
  name: string
  /**
   * Description of the data export.
   */
  description?: string | null
}


/**
 * Create a token.
 */
export type RegionalApiCreateTokenRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * ID of the Project the token belongs to.
   */
  projectId?: string | null
  /**
   * Name of the token.
   */
  name: string
  /**
   * Token permission scopes.
   */
  tokenScopes?: TokenScope[] | null
}


/**
 * Delete a contact point.
 */
export type RegionalApiDeleteContactPointRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * ID of the Project containing the contact point to delete.
   */
  projectId?: string | null
  /**
   * Email address of the contact point to delete.
   *
   * One-of ('configuration'): at most one of 'email' could be set.
   */
  email?: ContactPointEmail | null
}


/**
 * Delete a data source.
 */
export type RegionalApiDeleteDataSourceRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * ID of the data source to delete.
   */
  dataSourceId: string
}


/**
 * Delete a data export.
 */
export type RegionalApiDeleteExporterRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * ID of the data export to update.
   */
  exporterId: string
}


/**
 * Delete a token.
 */
export type RegionalApiDeleteTokenRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * ID of the token to delete.
   */
  tokenId: string
}


/**
 * Disable the Alert manager.
 */
export type RegionalApiDisableAlertManagerRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * ID of the Project to disable the Alert manager in.
   */
  projectId?: string | null
}


export type RegionalApiDisableAlertRulesRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * ID of the Project.
   */
  projectId?: string | null
  /**
   * List of IDs of the rules to enable. If empty, disables all preconfigured rules.
   */
  ruleIds?: string[] | null
}


/**
 * Disable the sending of managed alerts.
 */
export type RegionalApiDisableManagedAlertsRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * ID of the Project.
   */
  projectId?: string | null
}


/**
 * Enable the Alert manager.
 */
export type RegionalApiEnableAlertManagerRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * ID of the Project to enable the Alert manager in.
   */
  projectId?: string | null
}


export type RegionalApiEnableAlertRulesRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * ID of the Project.
   */
  projectId?: string | null
  /**
   * List of IDs of the rules to enable. If empty, enables all preconfigured rules.
   */
  ruleIds?: string[] | null
}


/**
 * Enable the sending of managed alerts.
 */
export type RegionalApiEnableManagedAlertsRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * ID of the Project.
   */
  projectId?: string | null
}


/**
 * Get the Alert manager.
 */
export type RegionalApiGetAlertManagerRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * Project ID of the requested Alert manager.
   */
  projectId?: string | null
}


/**
 * Get Cockpit configuration.
 */
export type RegionalApiGetConfigRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
}


/**
 * Retrieve a data source.
 */
export type RegionalApiGetDataSourceRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * ID of the relevant data source.
   */
  dataSourceId: string
}


/**
 * Retrieve a specific data export.
 */
export type RegionalApiGetExporterRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * ID of the data export to retrieve.
   */
  exporterId: string
}


export type RegionalApiGetRulesCountRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * ID of the Project to retrieve the rule count for.
   */
  projectId?: string | null
}


/**
 * Get a token.
 */
export type RegionalApiGetTokenRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * Token ID.
   */
  tokenId: string
}


export type RegionalApiGetUsageOverviewRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  projectId?: string | null
  interval?: string | null
}


/**
 * Retrieve a list of alerts.
 */
export type RegionalApiListAlertsRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * Project ID to filter for, only alerts from this Project will be returned.
   */
  projectId?: string | null
  /**
   * Returns only alerts with the given activation status. If omitted, no alert filtering is applied. Other filters may still apply.
   */
  ruleStatus?: AlertStatus | null
  /**
   * True returns only preconfigured alerts. False returns only custom alerts. If omitted, no filtering is applied on alert types. Other filters may still apply.
   */
  isPreconfigured?: boolean | null
  /**
   * Valid values to filter on are `inactive`, `pending` and `firing`. If omitted, no filtering is applied on alert states. Other filters may still apply.
   */
  state?: AlertState | null
  /**
   * If omitted, only alerts from the default Scaleway metrics data source will be listed.
   */
  dataSourceId?: string | null
}


/**
 * List contact points.
 */
export type RegionalApiListContactPointsRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * ID of the Project containing the contact points to list.
   */
  projectId?: string | null
  /**
   * Page number to return, from the paginated results.
   */
  page?: number | null
  /**
   * Total count of contact points to return per page.
   */
  pageSize?: number | null
}


/**
 * List data sources.
 */
export type RegionalApiListDataSourcesRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * Project ID to filter for, only data sources from this Project will be returned.
   */
  projectId?: string | null
  /**
   * Origin to filter for, only data sources with matching origin will be returned. If omitted, all types will be returned.
   */
  origin?: DataSourceOrigin | null
  /**
   * Types to filter for (metrics, logs, traces), only data sources with matching types will be returned. If omitted, all types will be returned.
   */
  types?: DataSourceType[] | null
  /**
   * Page number to return, from the paginated results.
   */
  page?: number | null
  /**
   * Number of data sources to return per page.
   */
  pageSize?: number | null
  /**
   * Sort order for data sources in the response.
   */
  orderBy?: ListDataSourcesRequestOrderBy | null
}


/**
 * List all data exports.
 */
export type RegionalApiListExportersRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * Project ID to filter for. Only data exports from this Project will be returned.
   */
  projectId?: string | null
  /**
   * Data source ID to filter for. Only data exports linked to this data source will be returned.
   */
  datasourceId?: string | null
  /**
   * Page number to return from the paginated results.
   */
  page?: number | null
  /**
   * Number of data exports to return per page.
   */
  pageSize?: number | null
  /**
   * Sort order for data exports in the response.
   */
  orderBy?: ListExportersRequestOrderBy | null
}


/**
 * List all Scaleway products that send metrics and/or logs to Cockpit.
 */
export type RegionalApiListProductsRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * Page number to return from the paginated results.
   */
  page?: number | null
  /**
   * Number of products to return per page.
   */
  pageSize?: number | null
  /**
   * Sort order for products in the response.
   */
  orderBy?: ListProductsRequestOrderBy | null
}


/**
 * List tokens.
 */
export type RegionalApiListTokensRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * ID of the Project the tokens belong to.
   */
  projectId?: string | null
  /**
   * Token scopes to filter for.
   */
  tokenScopes?: TokenScope[] | null
  /**
   * Page number to return, from the paginated results.
   */
  page?: number | null
  /**
   * Number of tokens to return per page.
   */
  pageSize?: number | null
  /**
   * Order in which to return results.
   */
  orderBy?: ListTokensRequestOrderBy | null
}


/**
 * Request to trigger a test alert.
 */
export type RegionalApiTriggerTestAlertRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * ID of the Project.
   */
  projectId?: string | null
}


/**
 * Update a contact point.
 */
export type RegionalApiUpdateContactPointRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * ID of the Project containing the contact point to update.
   */
  projectId?: string | null
  /**
   * Email address of the contact point to update.
   *
   * One-of ('configuration'): at most one of 'email' could be set.
   */
  email?: ContactPointEmail | null
  /**
   * Enable or disable notifications when alert is resolved.
   */
  sendResolvedNotifications?: boolean | null
}


/**
 * Update a data source name.
 */
export type RegionalApiUpdateDataSourceRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * ID of the data source to update.
   */
  dataSourceId: string
  /**
   * Updated name of the data source.
   */
  name?: string | null
  /**
   * Duration for which the data will be retained in the data source.
   */
  retentionDays?: number | null
  /**
   * Updated limits of the data source. Only allowed on a metrics data source. A limit not set keeps its current value.
   *
   * One-of ('limits'): at most one of 'metricsLimits', 'logsLimits', 'tracesLimits' could be set.
   */
  metricsLimits?: DataSourceMetricsLimits | null
  /**
   * Updated limits of the data source. Only allowed on a logs data source. A limit not set keeps its current value.
   *
   * One-of ('limits'): at most one of 'metricsLimits', 'logsLimits', 'tracesLimits' could be set.
   */
  logsLimits?: DataSourceLogsLimits | null
  /**
   * Updated limits of the data source. Only allowed on a traces data source. A limit not set keeps its current value.
   *
   * One-of ('limits'): at most one of 'metricsLimits', 'logsLimits', 'tracesLimits' could be set.
   */
  tracesLimits?: DataSourceTracesLimits | null
}


/**
 * Update an existing data export.
 */
export type RegionalApiUpdateExporterRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * ID of the data export to update.
   */
  exporterId: string
  /**
   * Updated Datadog destination configuration for the data export.
   *
   * One-of ('destination'): at most one of 'datadogDestination', 'otlpDestination' could be set.
   */
  datadogDestination?: ExporterDatadogDestination | null
  /**
   * Updated OTLP destination configuration for the data export.
   *
   * One-of ('destination'): at most one of 'datadogDestination', 'otlpDestination' could be set.
   */
  otlpDestination?: ExporterOTLPDestination | null
  /**
   * Updated name of the data export.
   */
  name?: string | null
  /**
   * Updated description of the data export.
   */
  description?: string | null
  /**
   * To include all products in your data export, you can use an array containing "all"
You can retrieve the complete list of product names using the `ListProducts` endpoint.
   */
  exportedProducts?: string[] | null
}


export interface UsageOverview {
  scalewayMetricsUsage?: Usage | null
  scalewayLogsUsage?: Usage | null
  externalMetricsUsage?: Usage | null
  externalLogsUsage?: Usage | null
  externalTracesUsage?: Usage | null
}


