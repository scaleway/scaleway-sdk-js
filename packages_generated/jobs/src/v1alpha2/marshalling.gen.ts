// This file was automatically generated. DO NOT EDIT.
// If you have any remark or suggestion do not hesitate to open an issue.
import randomName from '@scaleway/random-name'
import { isJSONObject, marshalBlobToScwFile, marshalDecimal, marshalMoney, marshalScwFile, marshalTimeSeries, resolveOneOf, unmarshalArrayOfObject, unmarshalDate, unmarshalDecimal, unmarshalMapOfObject, unmarshalMoney, unmarshalScwFile, unmarshalServiceInfo, unmarshalTimeSeries, unmarshalTimeSeriesPoint } from '@scaleway/sdk-client'
import type { Zone as ScwZone, Region as ScwRegion, DefaultValues } from '@scaleway/sdk-client'
import type {
  SecretEnvVar,
  SecretFile,
  Secret,
  CronSchedule,
  RetryPolicy,
  JobDefinition,
  JobRun,
  TriggerCronConfig,
  Trigger,
  CreateSecretsResponse,
  JobLimits,
  ListJobDefinitionsResponse,
  Resource,
  ListJobResourcesResponse,
  ListJobRunsResponse,
  ListSecretsResponse,
  ListTriggersResponse,
  StartJobDefinitionResponse,
  CreateJobDefinitionRequestCronScheduleConfig,
  CreateJobDefinitionRequest,
  CreateSecretsRequestSecretConfig,
  CreateSecretsRequest,
  CreateTriggerRequestCronConfig,
  CreateTriggerRequest,
  StartJobDefinitionRequest,
  UpdateJobDefinitionRequestCronScheduleConfig,
  UpdateJobDefinitionRequestUpdateRetryPolicy,
  UpdateJobDefinitionRequest,
  UpdateSecretRequest,
  UpdateTriggerRequestCronConfig,
  UpdateTriggerRequest,
} from './types.gen.js'

const unmarshalSecretEnvVar = (data: unknown): SecretEnvVar => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'SecretEnvVar' failed as data isn't a dictionary.`,
    )
  }

  return {
    name: data.name,
  } as SecretEnvVar
}

const unmarshalSecretFile = (data: unknown): SecretFile => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'SecretFile' failed as data isn't a dictionary.`,
    )
  }

  return {
    path: data.path,
  } as SecretFile
}

export const unmarshalSecret = (data: unknown): Secret => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'Secret' failed as data isn't a dictionary.`,
    )
  }

  return {
    envVar: data.env_var ? unmarshalSecretEnvVar(data.env_var) : null,
    file: data.file ? unmarshalSecretFile(data.file) : null,
    jobDefinitionId: data.job_definition_id,
    region: data.region,
    secretId: data.secret_id,
    secretManagerId: data.secret_manager_id,
    secretManagerVersion: data.secret_manager_version,
    srn: data.srn,
  } as Secret
}

const unmarshalCronSchedule = (data: unknown): CronSchedule => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'CronSchedule' failed as data isn't a dictionary.`,
    )
  }

  return {
    schedule: data.schedule,
    timezone: data.timezone,
  } as CronSchedule
}

const unmarshalRetryPolicy = (data: unknown): RetryPolicy => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'RetryPolicy' failed as data isn't a dictionary.`,
    )
  }

  return {
    maxRetries: data.max_retries,
  } as RetryPolicy
}

export const unmarshalJobDefinition = (data: unknown): JobDefinition => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'JobDefinition' failed as data isn't a dictionary.`,
    )
  }

  return {
    args: data.args,
    command: data.command ?? null,
    cpuLimit: data.cpu_limit,
    createdAt: unmarshalDate(data.created_at) ?? null,
    cronSchedule: data.cron_schedule ? unmarshalCronSchedule(data.cron_schedule) : null,
    description: data.description,
    environmentVariables: data.environment_variables,
    id: data.id,
    imageUri: data.image_uri,
    jobTimeout: data.job_timeout ?? null,
    localStorageCapacity: data.local_storage_capacity,
    memoryLimit: data.memory_limit,
    name: data.name,
    privateNetworkId: data.private_network_id ?? null,
    projectId: data.project_id,
    region: data.region,
    retryPolicy: data.retry_policy ? unmarshalRetryPolicy(data.retry_policy) : null,
    srn: data.srn,
    startupCommand: data.startup_command,
    updatedAt: unmarshalDate(data.updated_at) ?? null,
  } as JobDefinition
}

export const unmarshalJobRun = (data: unknown): JobRun => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'JobRun' failed as data isn't a dictionary.`,
    )
  }

  return {
    args: data.args,
    attempts: data.attempts ?? null,
    command: data.command ?? null,
    cpuLimit: data.cpu_limit,
    createdAt: unmarshalDate(data.created_at) ?? null,
    environmentVariables: data.environment_variables,
    errorMessage: data.error_message ?? null,
    exitCode: data.exit_code ?? null,
    id: data.id,
    jobDefinitionId: data.job_definition_id,
    localStorageCapacity: data.local_storage_capacity,
    memoryLimit: data.memory_limit,
    privateNetworkId: data.private_network_id ?? null,
    reason: data.reason ? data.reason : null,
    region: data.region,
    runDuration: data.run_duration ?? null,
    srn: data.srn,
    startedAt: unmarshalDate(data.started_at) ?? null,
    startupCommand: data.startup_command,
    state: data.state,
    terminatedAt: unmarshalDate(data.terminated_at) ?? null,
    updatedAt: unmarshalDate(data.updated_at) ?? null,
  } as JobRun
}

const unmarshalTriggerCronConfig = (data: unknown): TriggerCronConfig => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'TriggerCronConfig' failed as data isn't a dictionary.`,
    )
  }

  return {
    args: data.args,
    schedule: data.schedule,
    startupCommand: data.startup_command,
    timezone: data.timezone,
  } as TriggerCronConfig
}

export const unmarshalTrigger = (data: unknown): Trigger => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'Trigger' failed as data isn't a dictionary.`,
    )
  }

  return {
    createdAt: unmarshalDate(data.created_at) ?? null,
    cronConfig: data.cron_config ? unmarshalTriggerCronConfig(data.cron_config) : null,
    id: data.id,
    jobDefinitionId: data.job_definition_id,
    name: data.name,
    region: data.region,
    srn: data.srn,
    updatedAt: unmarshalDate(data.updated_at) ?? null,
  } as Trigger
}

export const unmarshalCreateSecretsResponse = (data: unknown): CreateSecretsResponse => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'CreateSecretsResponse' failed as data isn't a dictionary.`,
    )
  }

  return {
    secrets: unmarshalArrayOfObject(data.secrets, unmarshalSecret),
  } as CreateSecretsResponse
}

export const unmarshalJobLimits = (data: unknown): JobLimits => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'JobLimits' failed as data isn't a dictionary.`,
    )
  }

  return {
    secretsPerJobDefinition: data.secrets_per_job_definition,
  } as JobLimits
}

export const unmarshalListJobDefinitionsResponse = (data: unknown): ListJobDefinitionsResponse => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'ListJobDefinitionsResponse' failed as data isn't a dictionary.`,
    )
  }

  return {
    jobDefinitions: unmarshalArrayOfObject(data.job_definitions, unmarshalJobDefinition),
    totalCount: data.total_count,
  } as ListJobDefinitionsResponse
}

const unmarshalResource = (data: unknown): Resource => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'Resource' failed as data isn't a dictionary.`,
    )
  }

  return {
    computeLimitMvcpu: data.compute_limit_mvcpu,
    memoryLimitBytes: data.memory_limit_bytes,
  } as Resource
}

export const unmarshalListJobResourcesResponse = (data: unknown): ListJobResourcesResponse => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'ListJobResourcesResponse' failed as data isn't a dictionary.`,
    )
  }

  return {
    resources: unmarshalArrayOfObject(data.resources, unmarshalResource),
  } as ListJobResourcesResponse
}

export const unmarshalListJobRunsResponse = (data: unknown): ListJobRunsResponse => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'ListJobRunsResponse' failed as data isn't a dictionary.`,
    )
  }

  return {
    jobRuns: unmarshalArrayOfObject(data.job_runs, unmarshalJobRun),
    totalCount: data.total_count,
  } as ListJobRunsResponse
}

export const unmarshalListSecretsResponse = (data: unknown): ListSecretsResponse => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'ListSecretsResponse' failed as data isn't a dictionary.`,
    )
  }

  return {
    secrets: unmarshalArrayOfObject(data.secrets, unmarshalSecret),
    totalCount: data.total_count,
  } as ListSecretsResponse
}

export const unmarshalListTriggersResponse = (data: unknown): ListTriggersResponse => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'ListTriggersResponse' failed as data isn't a dictionary.`,
    )
  }

  return {
    totalCount: data.total_count,
    triggers: unmarshalArrayOfObject(data.triggers, unmarshalTrigger),
  } as ListTriggersResponse
}

export const unmarshalStartJobDefinitionResponse = (data: unknown): StartJobDefinitionResponse => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'StartJobDefinitionResponse' failed as data isn't a dictionary.`,
    )
  }

  return {
    jobRuns: unmarshalArrayOfObject(data.job_runs, unmarshalJobRun),
  } as StartJobDefinitionResponse
}

const marshalCreateJobDefinitionRequestCronScheduleConfig = (
  request: CreateJobDefinitionRequestCronScheduleConfig,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  schedule: request.schedule,
  timezone: request.timezone,
})

const marshalRetryPolicy = (
  request: RetryPolicy,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  max_retries: request.maxRetries,
})

export const marshalCreateJobDefinitionRequest = (
  request: CreateJobDefinitionRequest,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  args: request.args,
  command: request.command,
  cpu_limit: request.cpuLimit,
  cron_schedule: ((request.cronSchedule != null) ?  marshalCreateJobDefinitionRequestCronScheduleConfig(request.cronSchedule, defaults): undefined),
  description: request.description,
  environment_variables: ((request.environmentVariables != null) ?  request.environmentVariables: undefined),
  image_uri: request.imageUri,
  job_timeout: request.jobTimeout,
  local_storage_capacity: request.localStorageCapacity,
  memory_limit: request.memoryLimit,
  name: request.name || randomName('job'),
  private_network_id: request.privateNetworkId,
  project_id: request.projectId ?? defaults.defaultProjectId,
  retry_policy: ((request.retryPolicy != null) ?  marshalRetryPolicy(request.retryPolicy, defaults): undefined),
  startup_command: request.startupCommand,
})

const marshalCreateSecretsRequestSecretConfig = (
  request: CreateSecretsRequestSecretConfig,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  secret_manager_id: request.secretManagerId,
  secret_manager_version: request.secretManagerVersion,  
  ...resolveOneOf([
    {param: 'path',
      value: request.path,
    },
    {param: 'env_var_name',
      value: request.envVarName,
    },
  ]),
})

export const marshalCreateSecretsRequest = (
  request: CreateSecretsRequest,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  job_definition_id: request.jobDefinitionId,
  secrets:  request.secrets.map(elt => marshalCreateSecretsRequestSecretConfig(elt, defaults)),
})

const marshalCreateTriggerRequestCronConfig = (
  request: CreateTriggerRequestCronConfig,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  args: request.args,
  schedule: request.schedule,
  startup_command: request.startupCommand,
  timezone: request.timezone,
})

export const marshalCreateTriggerRequest = (
  request: CreateTriggerRequest,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  job_definition_id: request.jobDefinitionId,
  name: request.name,  
  ...resolveOneOf([
    {param: 'cron_config',
      value: (request.cronConfig != null) ? marshalCreateTriggerRequestCronConfig(request.cronConfig, defaults)
      : undefined,
    },
  ]),
})

export const marshalStartJobDefinitionRequest = (
  request: StartJobDefinitionRequest,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  args: request.args,
  command: request.command,
  environment_variables: request.environmentVariables,
  replicas: request.replicas,
  startup_command: request.startupCommand,
})

const marshalUpdateJobDefinitionRequestCronScheduleConfig = (
  request: UpdateJobDefinitionRequestCronScheduleConfig,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  schedule: request.schedule,
  timezone: request.timezone,
})

const marshalUpdateJobDefinitionRequestUpdateRetryPolicy = (
  request: UpdateJobDefinitionRequestUpdateRetryPolicy,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  max_retries: request.maxRetries,
})

export const marshalUpdateJobDefinitionRequest = (
  request: UpdateJobDefinitionRequest,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  args: request.args,
  command: request.command,
  cpu_limit: request.cpuLimit,
  cron_schedule: ((request.cronSchedule != null) ?  marshalUpdateJobDefinitionRequestCronScheduleConfig(request.cronSchedule, defaults): undefined),
  description: request.description,
  environment_variables: request.environmentVariables,
  image_uri: request.imageUri,
  job_timeout: request.jobTimeout,
  local_storage_capacity: request.localStorageCapacity,
  memory_limit: request.memoryLimit,
  name: request.name,
  private_network_id: request.privateNetworkId,
  retry_policy: ((request.retryPolicy != null) ?  marshalUpdateJobDefinitionRequestUpdateRetryPolicy(request.retryPolicy, defaults): undefined),
  startup_command: request.startupCommand,
})

export const marshalUpdateSecretRequest = (
  request: UpdateSecretRequest,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  secret_manager_version: request.secretManagerVersion,  
  ...resolveOneOf([
    {param: 'path',
      value: request.path,
    },
    {param: 'env_var_name',
      value: request.envVarName,
    },
  ]),
})

const marshalUpdateTriggerRequestCronConfig = (
  request: UpdateTriggerRequestCronConfig,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  args: request.args,
  schedule: request.schedule,
  startup_command: request.startupCommand,
  timezone: request.timezone,
})

export const marshalUpdateTriggerRequest = (
  request: UpdateTriggerRequest,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  name: request.name,  
  ...resolveOneOf([
    {param: 'cron_config',
      value: (request.cronConfig != null) ? marshalUpdateTriggerRequestCronConfig(request.cronConfig, defaults)
      : undefined,
    },
  ]),
})
