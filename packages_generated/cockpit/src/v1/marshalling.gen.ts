// This file was automatically generated. DO NOT EDIT.
// If you have any remark or suggestion do not hesitate to open an issue.
import randomName from '@scaleway/random-name'
import { isJSONObject, marshalBlobToScwFile, marshalDecimal, marshalMoney, marshalScwFile, marshalTimeSeries, resolveOneOf, unmarshalArrayOfObject, unmarshalDate, unmarshalDecimal, unmarshalMapOfObject, unmarshalMoney, unmarshalScwFile, unmarshalServiceInfo, unmarshalTimeSeries, unmarshalTimeSeriesPoint } from '@scaleway/sdk-client'
import type { Zone as ScwZone, Region as ScwRegion, DefaultValues } from '@scaleway/sdk-client'
import type {
  ContactPointEmail,
  ContactPoint,
  DataSourceLogsLimits,
  DataSourceMetricsLimits,
  DataSourceTracesLimits,
  DataSource,
  ExporterDatadogDestination,
  ExporterOTLPDestination,
  Exporter,
  GrafanaProductDashboard,
  GrafanaUser,
  Plan,
  Token,
  AlertManager,
  DisableAlertRulesResponse,
  EnableAlertRulesResponse,
  GetConfigResponseBounds,
  GetConfigResponseRetention,
  GetConfigResponse,
  RulesCount,
  GetRulesCountResponse,
  Grafana,
  PreconfiguredAlertData,
  Alert,
  ListAlertsResponse,
  ListContactPointsResponse,
  ListDataSourcesResponse,
  ListExportersResponse,
  ListGrafanaProductDashboardsResponse,
  ListGrafanaUsersResponse,
  ListPlansResponse,
  Product,
  ListProductsResponse,
  ListTokensResponse,
  Usage,
  UsageOverview,
  GlobalApiCreateGrafanaUserRequest,
  GlobalApiResetGrafanaUserPasswordRequest,
  GlobalApiSelectPlanRequest,
  GlobalApiSyncGrafanaDataSourcesRequest,
  RegionalApiCreateContactPointRequest,
  RegionalApiCreateDataSourceRequest,
  RegionalApiCreateExporterRequest,
  RegionalApiCreateTokenRequest,
  RegionalApiDeleteContactPointRequest,
  RegionalApiDisableAlertManagerRequest,
  RegionalApiDisableAlertRulesRequest,
  RegionalApiDisableManagedAlertsRequest,
  RegionalApiEnableAlertManagerRequest,
  RegionalApiEnableAlertRulesRequest,
  RegionalApiEnableManagedAlertsRequest,
  RegionalApiTriggerTestAlertRequest,
  RegionalApiUpdateContactPointRequest,
  RegionalApiUpdateDataSourceRequest,
  RegionalApiUpdateExporterRequest,
} from './types.gen.js'

const unmarshalContactPointEmail = (data: unknown): ContactPointEmail => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'ContactPointEmail' failed as data isn't a dictionary.`,
    )
  }

  return {
    to: data.to,
  } as ContactPointEmail
}

export const unmarshalContactPoint = (data: unknown): ContactPoint => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'ContactPoint' failed as data isn't a dictionary.`,
    )
  }

  return {
    email: data.email ? unmarshalContactPointEmail(data.email) : null,
    region: data.region,
    sendResolvedNotifications: data.send_resolved_notifications,
  } as ContactPoint
}

const unmarshalDataSourceLogsLimits = (data: unknown): DataSourceLogsLimits => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'DataSourceLogsLimits' failed as data isn't a dictionary.`,
    )
  }

  return {
    ingestionRateLimitBytesPerSecond: data.ingestion_rate_limit_bytes_per_second ?? null,
  } as DataSourceLogsLimits
}

const unmarshalDataSourceMetricsLimits = (data: unknown): DataSourceMetricsLimits => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'DataSourceMetricsLimits' failed as data isn't a dictionary.`,
    )
  }

  return {
    ingestionRateLimitSamplesPerSecond: data.ingestion_rate_limit_samples_per_second ?? null,
    maxSeries: data.max_series ?? null,
  } as DataSourceMetricsLimits
}

const unmarshalDataSourceTracesLimits = (data: unknown): DataSourceTracesLimits => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'DataSourceTracesLimits' failed as data isn't a dictionary.`,
    )
  }

  return {
    ingestionRateLimitBytesPerSecond: data.ingestion_rate_limit_bytes_per_second ?? null,
  } as DataSourceTracesLimits
}

export const unmarshalDataSource = (data: unknown): DataSource => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'DataSource' failed as data isn't a dictionary.`,
    )
  }

  return {
    createdAt: unmarshalDate(data.created_at) ?? null,
    currentMonthUsage: data.current_month_usage ?? null,
    id: data.id,
    logsLimits: data.logs_limits ? unmarshalDataSourceLogsLimits(data.logs_limits) : null,
    metricsLimits: data.metrics_limits ? unmarshalDataSourceMetricsLimits(data.metrics_limits) : null,
    name: data.name,
    origin: data.origin,
    projectId: data.project_id,
    region: data.region,
    retentionDays: data.retention_days,
    srn: data.srn,
    synchronizedWithGrafana: data.synchronized_with_grafana,
    tracesLimits: data.traces_limits ? unmarshalDataSourceTracesLimits(data.traces_limits) : null,
    type: data.type,
    updatedAt: unmarshalDate(data.updated_at) ?? null,
    url: data.url,
  } as DataSource
}

const unmarshalExporterDatadogDestination = (data: unknown): ExporterDatadogDestination => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'ExporterDatadogDestination' failed as data isn't a dictionary.`,
    )
  }

  return {
    apiKey: data.api_key ?? null,
    endpoint: data.endpoint ?? null,
  } as ExporterDatadogDestination
}

const unmarshalExporterOTLPDestination = (data: unknown): ExporterOTLPDestination => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'ExporterOTLPDestination' failed as data isn't a dictionary.`,
    )
  }

  return {
    endpoint: data.endpoint,
    headers: data.headers,
  } as ExporterOTLPDestination
}

export const unmarshalExporter = (data: unknown): Exporter => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'Exporter' failed as data isn't a dictionary.`,
    )
  }

  return {
    createdAt: unmarshalDate(data.created_at) ?? null,
    datadogDestination: data.datadog_destination ? unmarshalExporterDatadogDestination(data.datadog_destination) : null,
    datasourceId: data.datasource_id,
    description: data.description,
    exportedProducts: data.exported_products,
    id: data.id,
    name: data.name,
    otlpDestination: data.otlp_destination ? unmarshalExporterOTLPDestination(data.otlp_destination) : null,
    region: data.region,
    srn: data.srn,
    status: data.status,
    updatedAt: unmarshalDate(data.updated_at) ?? null,
  } as Exporter
}

export const unmarshalGrafanaProductDashboard = (data: unknown): GrafanaProductDashboard => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'GrafanaProductDashboard' failed as data isn't a dictionary.`,
    )
  }

  return {
    name: data.name,
    tags: data.tags,
    title: data.title,
    url: data.url,
    variables: data.variables,
  } as GrafanaProductDashboard
}

export const unmarshalGrafanaUser = (data: unknown): GrafanaUser => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'GrafanaUser' failed as data isn't a dictionary.`,
    )
  }

  return {
    id: data.id,
    login: data.login,
    password: data.password ?? null,
    role: data.role,
  } as GrafanaUser
}

export const unmarshalPlan = (data: unknown): Plan => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'Plan' failed as data isn't a dictionary.`,
    )
  }

  return {
    logsIngestionPrice: data.logs_ingestion_price,
    monthlyPrice: data.monthly_price,
    name: data.name,
    retentionLogsInterval: data.retention_logs_interval ?? null,
    retentionMetricsInterval: data.retention_metrics_interval ?? null,
    retentionTracesInterval: data.retention_traces_interval ?? null,
    sampleIngestionPrice: data.sample_ingestion_price,
    tracesIngestionPrice: data.traces_ingestion_price,
  } as Plan
}

export const unmarshalToken = (data: unknown): Token => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'Token' failed as data isn't a dictionary.`,
    )
  }

  return {
    createdAt: unmarshalDate(data.created_at) ?? null,
    id: data.id,
    name: data.name,
    projectId: data.project_id,
    region: data.region,
    scopes: data.scopes,
    secretKey: data.secret_key ?? null,
    updatedAt: unmarshalDate(data.updated_at) ?? null,
  } as Token
}

export const unmarshalAlertManager = (data: unknown): AlertManager => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'AlertManager' failed as data isn't a dictionary.`,
    )
  }

  return {
    alertManagerEnabled: data.alert_manager_enabled,
    alertManagerUrl: data.alert_manager_url ?? null,
    managedAlertsEnabled: data.managed_alerts_enabled,
    projectId: data.project_id,
    region: data.region,
    srn: data.srn,
  } as AlertManager
}

export const unmarshalDisableAlertRulesResponse = (data: unknown): DisableAlertRulesResponse => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'DisableAlertRulesResponse' failed as data isn't a dictionary.`,
    )
  }

  return {
    disabledRuleIds: data.disabled_rule_ids,
  } as DisableAlertRulesResponse
}

export const unmarshalEnableAlertRulesResponse = (data: unknown): EnableAlertRulesResponse => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'EnableAlertRulesResponse' failed as data isn't a dictionary.`,
    )
  }

  return {
    enabledRuleIds: data.enabled_rule_ids,
  } as EnableAlertRulesResponse
}

const unmarshalGetConfigResponseBounds = (data: unknown): GetConfigResponseBounds => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'GetConfigResponseBounds' failed as data isn't a dictionary.`,
    )
  }

  return {
    defaultValue: data.default_value,
    maxValue: data.max_value,
    minValue: data.min_value,
  } as GetConfigResponseBounds
}

const unmarshalGetConfigResponseRetention = (data: unknown): GetConfigResponseRetention => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'GetConfigResponseRetention' failed as data isn't a dictionary.`,
    )
  }

  return {
    defaultDays: data.default_days,
    maxDays: data.max_days,
    minDays: data.min_days,
  } as GetConfigResponseRetention
}

export const unmarshalGetConfigResponse = (data: unknown): GetConfigResponse => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'GetConfigResponse' failed as data isn't a dictionary.`,
    )
  }

  return {
    customLogsIngestionRateLimitBytesPerSecond: data.custom_logs_ingestion_rate_limit_bytes_per_second ? unmarshalGetConfigResponseBounds(data.custom_logs_ingestion_rate_limit_bytes_per_second) : null,
    customLogsRetention: data.custom_logs_retention ? unmarshalGetConfigResponseRetention(data.custom_logs_retention) : null,
    customMetricsIngestionRateLimitSamplesPerSecond: data.custom_metrics_ingestion_rate_limit_samples_per_second ? unmarshalGetConfigResponseBounds(data.custom_metrics_ingestion_rate_limit_samples_per_second) : null,
    customMetricsMaxSeries: data.custom_metrics_max_series ? unmarshalGetConfigResponseBounds(data.custom_metrics_max_series) : null,
    customMetricsRetention: data.custom_metrics_retention ? unmarshalGetConfigResponseRetention(data.custom_metrics_retention) : null,
    customTracesIngestionRateLimitBytesPerSecond: data.custom_traces_ingestion_rate_limit_bytes_per_second ? unmarshalGetConfigResponseBounds(data.custom_traces_ingestion_rate_limit_bytes_per_second) : null,
    customTracesRetention: data.custom_traces_retention ? unmarshalGetConfigResponseRetention(data.custom_traces_retention) : null,
    productLogsRetention: data.product_logs_retention ? unmarshalGetConfigResponseRetention(data.product_logs_retention) : null,
    productMetricsRetention: data.product_metrics_retention ? unmarshalGetConfigResponseRetention(data.product_metrics_retention) : null,
  } as GetConfigResponse
}

const unmarshalRulesCount = (data: unknown): RulesCount => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'RulesCount' failed as data isn't a dictionary.`,
    )
  }

  return {
    dataSourceId: data.data_source_id,
    dataSourceName: data.data_source_name,
    rulesCount: data.rules_count,
  } as RulesCount
}

export const unmarshalGetRulesCountResponse = (data: unknown): GetRulesCountResponse => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'GetRulesCountResponse' failed as data isn't a dictionary.`,
    )
  }

  return {
    customRulesCount: data.custom_rules_count,
    preconfiguredRulesCount: data.preconfigured_rules_count,
    rulesCountByDatasource: unmarshalArrayOfObject(data.rules_count_by_datasource, unmarshalRulesCount),
  } as GetRulesCountResponse
}

export const unmarshalGrafana = (data: unknown): Grafana => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'Grafana' failed as data isn't a dictionary.`,
    )
  }

  return {
    grafanaOrgId: data.grafana_org_id,
    grafanaUrl: data.grafana_url,
    projectId: data.project_id,
    srn: data.srn,
  } as Grafana
}

const unmarshalPreconfiguredAlertData = (data: unknown): PreconfiguredAlertData => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'PreconfiguredAlertData' failed as data isn't a dictionary.`,
    )
  }

  return {
    displayDescription: data.display_description,
    displayName: data.display_name,
    preconfiguredRuleId: data.preconfigured_rule_id,
    productFamily: data.product_family,
    productName: data.product_name,
  } as PreconfiguredAlertData
}

const unmarshalAlert = (data: unknown): Alert => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'Alert' failed as data isn't a dictionary.`,
    )
  }

  return {
    annotations: data.annotations,
    dataSourceId: data.data_source_id,
    duration: data.duration,
    name: data.name,
    preconfigured: data.preconfigured,
    preconfiguredData: data.preconfigured_data ? unmarshalPreconfiguredAlertData(data.preconfigured_data) : null,
    region: data.region,
    rule: data.rule,
    ruleStatus: data.rule_status,
    state: data.state ? data.state : null,
  } as Alert
}

export const unmarshalListAlertsResponse = (data: unknown): ListAlertsResponse => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'ListAlertsResponse' failed as data isn't a dictionary.`,
    )
  }

  return {
    alerts: unmarshalArrayOfObject(data.alerts, unmarshalAlert),
    totalCount: data.total_count,
  } as ListAlertsResponse
}

export const unmarshalListContactPointsResponse = (data: unknown): ListContactPointsResponse => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'ListContactPointsResponse' failed as data isn't a dictionary.`,
    )
  }

  return {
    contactPoints: unmarshalArrayOfObject(data.contact_points, unmarshalContactPoint),
    hasAdditionalContactPoints: data.has_additional_contact_points,
    hasAdditionalReceivers: data.has_additional_receivers,
    totalCount: data.total_count,
  } as ListContactPointsResponse
}

export const unmarshalListDataSourcesResponse = (data: unknown): ListDataSourcesResponse => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'ListDataSourcesResponse' failed as data isn't a dictionary.`,
    )
  }

  return {
    dataSources: unmarshalArrayOfObject(data.data_sources, unmarshalDataSource),
    totalCount: data.total_count,
  } as ListDataSourcesResponse
}

export const unmarshalListExportersResponse = (data: unknown): ListExportersResponse => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'ListExportersResponse' failed as data isn't a dictionary.`,
    )
  }

  return {
    exporters: unmarshalArrayOfObject(data.exporters, unmarshalExporter),
    totalCount: data.total_count,
  } as ListExportersResponse
}

export const unmarshalListGrafanaProductDashboardsResponse = (data: unknown): ListGrafanaProductDashboardsResponse => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'ListGrafanaProductDashboardsResponse' failed as data isn't a dictionary.`,
    )
  }

  return {
    dashboards: unmarshalArrayOfObject(data.dashboards, unmarshalGrafanaProductDashboard),
    totalCount: data.total_count,
  } as ListGrafanaProductDashboardsResponse
}

export const unmarshalListGrafanaUsersResponse = (data: unknown): ListGrafanaUsersResponse => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'ListGrafanaUsersResponse' failed as data isn't a dictionary.`,
    )
  }

  return {
    grafanaUsers: unmarshalArrayOfObject(data.grafana_users, unmarshalGrafanaUser),
    totalCount: data.total_count,
  } as ListGrafanaUsersResponse
}

export const unmarshalListPlansResponse = (data: unknown): ListPlansResponse => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'ListPlansResponse' failed as data isn't a dictionary.`,
    )
  }

  return {
    plans: unmarshalArrayOfObject(data.plans, unmarshalPlan),
    totalCount: data.total_count,
  } as ListPlansResponse
}

const unmarshalProduct = (data: unknown): Product => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'Product' failed as data isn't a dictionary.`,
    )
  }

  return {
    availableMetrics: data.available_metrics,
    displayName: data.display_name,
    familyName: data.family_name,
    name: data.name,
    resourceTypes: data.resource_types,
  } as Product
}

export const unmarshalListProductsResponse = (data: unknown): ListProductsResponse => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'ListProductsResponse' failed as data isn't a dictionary.`,
    )
  }

  return {
    productsList: unmarshalArrayOfObject(data.products_list, unmarshalProduct),
    totalCount: data.total_count,
  } as ListProductsResponse
}

export const unmarshalListTokensResponse = (data: unknown): ListTokensResponse => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'ListTokensResponse' failed as data isn't a dictionary.`,
    )
  }

  return {
    tokens: unmarshalArrayOfObject(data.tokens, unmarshalToken),
    totalCount: data.total_count,
  } as ListTokensResponse
}

const unmarshalUsage = (data: unknown): Usage => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'Usage' failed as data isn't a dictionary.`,
    )
  }

  return {
    dataSourceId: data.data_source_id ?? null,
    dataSourceOrigin: data.data_source_origin,
    dataSourceType: data.data_source_type,
    interval: data.interval ?? null,
    projectId: data.project_id,
    quantityOverInterval: data.quantity_over_interval,
    region: data.region,
    unit: data.unit,
  } as Usage
}

export const unmarshalUsageOverview = (data: unknown): UsageOverview => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'UsageOverview' failed as data isn't a dictionary.`,
    )
  }

  return {
    externalLogsUsage: data.external_logs_usage ? unmarshalUsage(data.external_logs_usage) : null,
    externalMetricsUsage: data.external_metrics_usage ? unmarshalUsage(data.external_metrics_usage) : null,
    externalTracesUsage: data.external_traces_usage ? unmarshalUsage(data.external_traces_usage) : null,
    scalewayLogsUsage: data.scaleway_logs_usage ? unmarshalUsage(data.scaleway_logs_usage) : null,
    scalewayMetricsUsage: data.scaleway_metrics_usage ? unmarshalUsage(data.scaleway_metrics_usage) : null,
  } as UsageOverview
}

export const marshalGlobalApiCreateGrafanaUserRequest = (
  request: GlobalApiCreateGrafanaUserRequest,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  login: request.login,
  project_id: request.projectId ?? defaults.defaultProjectId,
  role: request.role,
})

export const marshalGlobalApiResetGrafanaUserPasswordRequest = (
  request: GlobalApiResetGrafanaUserPasswordRequest,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  project_id: request.projectId ?? defaults.defaultProjectId,
})

export const marshalGlobalApiSelectPlanRequest = (
  request: GlobalApiSelectPlanRequest,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  plan_name: request.planName,
  project_id: request.projectId ?? defaults.defaultProjectId,
})

export const marshalGlobalApiSyncGrafanaDataSourcesRequest = (
  request: GlobalApiSyncGrafanaDataSourcesRequest,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  project_id: request.projectId ?? defaults.defaultProjectId,
})

const marshalContactPointEmail = (
  request: ContactPointEmail,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  to: request.to,
})

export const marshalRegionalApiCreateContactPointRequest = (
  request: RegionalApiCreateContactPointRequest,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  project_id: request.projectId ?? defaults.defaultProjectId,
  send_resolved_notifications: request.sendResolvedNotifications,  
  ...resolveOneOf([
    {param: 'email',
      value: (request.email != null) ? marshalContactPointEmail(request.email, defaults)
      : undefined,
    },
  ]),
})

const marshalDataSourceLogsLimits = (
  request: DataSourceLogsLimits,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  ingestion_rate_limit_bytes_per_second: request.ingestionRateLimitBytesPerSecond,
})

const marshalDataSourceMetricsLimits = (
  request: DataSourceMetricsLimits,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  ingestion_rate_limit_samples_per_second: request.ingestionRateLimitSamplesPerSecond,
  max_series: request.maxSeries,
})

const marshalDataSourceTracesLimits = (
  request: DataSourceTracesLimits,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  ingestion_rate_limit_bytes_per_second: request.ingestionRateLimitBytesPerSecond,
})

export const marshalRegionalApiCreateDataSourceRequest = (
  request: RegionalApiCreateDataSourceRequest,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  name: request.name,
  project_id: request.projectId ?? defaults.defaultProjectId,
  retention_days: request.retentionDays,
  type: request.type,  
  ...resolveOneOf([
    {param: 'metrics_limits',
      value: (request.metricsLimits != null) ? marshalDataSourceMetricsLimits(request.metricsLimits, defaults)
      : undefined,
    },
    {param: 'logs_limits',
      value: (request.logsLimits != null) ? marshalDataSourceLogsLimits(request.logsLimits, defaults)
      : undefined,
    },
    {param: 'traces_limits',
      value: (request.tracesLimits != null) ? marshalDataSourceTracesLimits(request.tracesLimits, defaults)
      : undefined,
    },
  ]),
})

const marshalExporterDatadogDestination = (
  request: ExporterDatadogDestination,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  api_key: request.apiKey,
  endpoint: request.endpoint,
})

const marshalExporterOTLPDestination = (
  request: ExporterOTLPDestination,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  endpoint: request.endpoint,
  headers:  request.headers,
})

export const marshalRegionalApiCreateExporterRequest = (
  request: RegionalApiCreateExporterRequest,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  datasource_id: request.datasourceId,
  description: request.description,
  exported_products: request.exportedProducts,
  name: request.name,  
  ...resolveOneOf([
    {param: 'datadog_destination',
      value: (request.datadogDestination != null) ? marshalExporterDatadogDestination(request.datadogDestination, defaults)
      : undefined,
    },
    {param: 'otlp_destination',
      value: (request.otlpDestination != null) ? marshalExporterOTLPDestination(request.otlpDestination, defaults)
      : undefined,
    },
  ]),
})

export const marshalRegionalApiCreateTokenRequest = (
  request: RegionalApiCreateTokenRequest,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  name: request.name,
  project_id: request.projectId ?? defaults.defaultProjectId,
  token_scopes: ((request.tokenScopes != null) ?  request.tokenScopes: undefined),
})

export const marshalRegionalApiDeleteContactPointRequest = (
  request: RegionalApiDeleteContactPointRequest,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  project_id: request.projectId ?? defaults.defaultProjectId,  
  ...resolveOneOf([
    {param: 'email',
      value: (request.email != null) ? marshalContactPointEmail(request.email, defaults)
      : undefined,
    },
  ]),
})

export const marshalRegionalApiDisableAlertManagerRequest = (
  request: RegionalApiDisableAlertManagerRequest,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  project_id: request.projectId ?? defaults.defaultProjectId,
})

export const marshalRegionalApiDisableAlertRulesRequest = (
  request: RegionalApiDisableAlertRulesRequest,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  project_id: request.projectId ?? defaults.defaultProjectId,
  rule_ids: request.ruleIds,
})

export const marshalRegionalApiDisableManagedAlertsRequest = (
  request: RegionalApiDisableManagedAlertsRequest,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  project_id: request.projectId ?? defaults.defaultProjectId,
})

export const marshalRegionalApiEnableAlertManagerRequest = (
  request: RegionalApiEnableAlertManagerRequest,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  project_id: request.projectId ?? defaults.defaultProjectId,
})

export const marshalRegionalApiEnableAlertRulesRequest = (
  request: RegionalApiEnableAlertRulesRequest,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  project_id: request.projectId ?? defaults.defaultProjectId,
  rule_ids: request.ruleIds,
})

export const marshalRegionalApiEnableManagedAlertsRequest = (
  request: RegionalApiEnableManagedAlertsRequest,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  project_id: request.projectId ?? defaults.defaultProjectId,
})

export const marshalRegionalApiTriggerTestAlertRequest = (
  request: RegionalApiTriggerTestAlertRequest,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  project_id: request.projectId ?? defaults.defaultProjectId,
})

export const marshalRegionalApiUpdateContactPointRequest = (
  request: RegionalApiUpdateContactPointRequest,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  project_id: request.projectId ?? defaults.defaultProjectId,
  send_resolved_notifications: request.sendResolvedNotifications,  
  ...resolveOneOf([
    {param: 'email',
      value: (request.email != null) ? marshalContactPointEmail(request.email, defaults)
      : undefined,
    },
  ]),
})

export const marshalRegionalApiUpdateDataSourceRequest = (
  request: RegionalApiUpdateDataSourceRequest,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  name: request.name,
  retention_days: request.retentionDays,  
  ...resolveOneOf([
    {param: 'metrics_limits',
      value: (request.metricsLimits != null) ? marshalDataSourceMetricsLimits(request.metricsLimits, defaults)
      : undefined,
    },
    {param: 'logs_limits',
      value: (request.logsLimits != null) ? marshalDataSourceLogsLimits(request.logsLimits, defaults)
      : undefined,
    },
    {param: 'traces_limits',
      value: (request.tracesLimits != null) ? marshalDataSourceTracesLimits(request.tracesLimits, defaults)
      : undefined,
    },
  ]),
})

export const marshalRegionalApiUpdateExporterRequest = (
  request: RegionalApiUpdateExporterRequest,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  description: request.description,
  exported_products: request.exportedProducts,
  name: request.name,  
  ...resolveOneOf([
    {param: 'datadog_destination',
      value: (request.datadogDestination != null) ? marshalExporterDatadogDestination(request.datadogDestination, defaults)
      : undefined,
    },
    {param: 'otlp_destination',
      value: (request.otlpDestination != null) ? marshalExporterOTLPDestination(request.otlpDestination, defaults)
      : undefined,
    },
  ]),
})
