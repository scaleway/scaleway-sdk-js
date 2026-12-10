// This file was automatically generated. DO NOT EDIT.
// If you have any remark or suggestion do not hesitate to open an issue.
import type { Decimal, Money, ServiceInfo, Region as ScwRegion, ScwFile, TimeSeries, Zone as ScwZone} from '@scaleway/sdk-client'


export type JobRunReason =
  | 'unknown_reason'
  | 'invalid_request'
  | 'timeout'
  | 'cancellation'
  | 'technical_error'
  | 'image_not_found'
  | 'invalid_image'
  | 'memory_usage_exceeded'
  | 'storage_usage_exceeded'
  | 'exited_with_error'
  | 'secret_disabled'
  | 'secret_not_found'
  | 'quota_exceeded'
  | 'application_not_started'

export type JobRunState =
  | 'unknown_state'
  | 'initialized'
  | 'validated'
  | 'queued'
  | 'running'
  | 'succeeded'
  | 'failed'
  | 'interrupting'
  | 'interrupted'
  | 'retrying'

export type ListJobDefinitionsRequestOrderBy =
  | 'created_at_asc'
  | 'created_at_desc'

export type ListJobRunsRequestOrderBy =
  | 'created_at_asc'
  | 'created_at_desc'

export type ListTriggersRequestOrderBy =
  | 'created_at_asc'
  | 'created_at_desc'

export interface SecretEnvVar {
  name: string
}


export interface SecretFile {
  path: string
}


export interface CronSchedule {
  /**
   * UNIX cron schedule to run job (e.g., '* * * * *').
   */
  schedule: string
  /**
   * Timezone for the cron schedule, in tz database format (e.g., 'Europe/Paris').
   */
  timezone: string
}


export interface RetryPolicy {
  /**
   * Maximum number of retries upon a job failure.
   */
  maxRetries: number
}


export interface TriggerCronConfig {
  /**
   * CRON schedule in UNIX format.
   */
  schedule: string
  /**
   * Time zone for the CRON schedule.
   */
  timezone: string
  /**
   * Startup command that will be used by the triggered job.
   */
  startupCommand: string[]
  /**
   * Arguments passed to the startup command used by the triggered job.
   */
  args: string[]
}


export interface CreateJobDefinitionRequestCronScheduleConfig {
  schedule: string
  timezone: string
}


export interface CreateSecretsRequestSecretConfig {
  secretManagerId: string
  secretManagerVersion: string
  /**
   *
   * One-of ('pathOrEnvVar'): at most one of 'path', 'envVarName' could be set.
   */
  path?: string | null
  /**
   *
   * One-of ('pathOrEnvVar'): at most one of 'path', 'envVarName' could be set.
   */
  envVarName?: string | null
}


export interface Secret {
  /**
   * UUID of the secret reference within the job.
   */
  secretId: string
  /**
   * SRN of the secret reference.
   */
  srn: string
  /**
   * UUID of the secret in Secret Manager.
   */
  secretManagerId: string
  /**
   * Version of the secret in Secret Manager.
   */
  secretManagerVersion: string
  /**
   * UUID of the job definition.
   */
  jobDefinitionId: string
  /**
   * File secret mounted inside the job.
   *
   * One-of ('secretConfig'): at most one of 'file', 'envVar' could be set.
   */
  file?: SecretFile | null
  /**
   * Environment variable used to expose the secret.
   *
   * One-of ('secretConfig'): at most one of 'file', 'envVar' could be set.
   */
  envVar?: SecretEnvVar | null
  /**
   * Region in which the secret reference exists.
   */
  region: ScwRegion
}


export interface CreateTriggerRequestCronConfig {
  /**
   * CRON schedule in UNIX format.
   */
  schedule: string
  /**
   * Time zone for the CRON schedule.
   */
  timezone: string
  /**
   * Startup command that will be used by the triggered job.
   */
  startupCommand: string[]
  /**
   * Arguments passed to the startup command used by the triggered job.
   */
  args: string[]
}


export interface JobDefinition {
  /**
   * UUID of the job definition.
   */
  id: string
  /**
   * SRN of the job definition.
   */
  srn: string
  /**
   * Name of the job definition.
   */
  name: string
  /**
   * UUID of the Scaleway Project containing the job.
   */
  projectId: string
  /**
   * Creation date of the job definition.
   */
  createdAt?: Date | null
  /**
   * Last update date of the job definition.
   */
  updatedAt?: Date | null
  /**
   * CPU limit of the job (in mvCPU).
   */
  cpuLimit: number
  /**
   * Memory limit of the job (in MiB).
   */
  memoryLimit: number
  /**
   * Local storage capacity of the job (in MiB).
   */
  localStorageCapacity: number
  /**
   * Image to use for the job.
   */
  imageUri: string
  /**
   * @deprecated Deprecated, please use startup_command instead.
   */
  command?: string | null
  /**
   * Environment variables of the job.
   */
  environmentVariables: Record<string, string>
  /**
   * Timeout of the job in seconds.
   */
  jobTimeout?: string | null
  /**
   * Description of the job.
   */
  description: string
  /**
   * Configure a cron for the job.
   */
  cronSchedule?: CronSchedule | null
  /**
   * Job startup command.
   */
  startupCommand: string[]
  /**
   * Job arguments passed to the startup command at runtime.
   */
  args: string[]
  /**
   * Retry behaviour in case of job failure.
   */
  retryPolicy?: RetryPolicy | null
  /**
   * When connected to a Private Network, the job runs can access other Scaleway resources in this Private Network.
   */
  privateNetworkId?: string | null
  /**
   * Region in which the job definition exists.
   */
  region: ScwRegion
}


export interface Resource {
  computeLimitMvcpu: number
  memoryLimitBytes: number
}


export interface JobRun {
  /**
   * UUID of the job run.
   */
  id: string
  /**
   * SRN of the job run.
   */
  srn: string
  /**
   * UUID of the job definition.
   */
  jobDefinitionId: string
  /**
   * Creation date of the job run.
   */
  createdAt?: Date | null
  /**
   * Last update date of the job run.
   */
  updatedAt?: Date | null
  /**
   * Start date of the job run.
   */
  startedAt?: Date | null
  /**
   * Termination date of the job run.
   */
  terminatedAt?: Date | null
  /**
   * Duration of the job run.
   */
  runDuration?: string | null
  /**
   * State of the job run.
   */
  state: JobRunState
  /**
   * Reason for failure if the job failed.
   */
  reason?: JobRunReason | null
  /**
   * Exit code of the job.
   */
  exitCode?: number | null
  /**
   * Error message if the job failed.
   */
  errorMessage?: string | null
  /**
   * CPU limit of the job (in mvCPU).
   */
  cpuLimit: number
  /**
   * Memory limit of the job (in MiB).
   */
  memoryLimit: number
  /**
   * Local storage capacity of the job (in MiB).
   */
  localStorageCapacity: number
  /**
   * @deprecated Deprecated, please use startup_command instead.
   */
  command?: string | null
  /**
   * Environment variables of the job run.
   */
  environmentVariables: Record<string, string>
  /**
   * Job startup command.
   */
  startupCommand: string[]
  /**
   * Job arguments passed to the startup command at runtime.
   */
  args: string[]
  /**
   * Number of run attempts.
   */
  attempts?: number | null
  /**
   * ID of the Private Network the job run was connected to, copied from the job definition when the run started.
   */
  privateNetworkId?: string | null
  /**
   * Region in which the job run exists.
   */
  region: ScwRegion
}


export interface Trigger {
  /**
   * UUID of the trigger.
   */
  id: string
  /**
   * SRN of the trigger.
   */
  srn: string
  /**
   * UUID of the job definition.
   */
  jobDefinitionId: string
  /**
   * Human readable name of the trigger.
   */
  name: string
  /**
   * Creation time of the trigger.
   */
  createdAt?: Date | null
  /**
   * Last update time of the trigger.
   */
  updatedAt?: Date | null
  /**
   * Configuration of the CRON trigger.
   *
   * One-of ('config'): at most one of 'cronConfig' could be set.
   */
  cronConfig?: TriggerCronConfig | null
  /**
   * Region in which the trigger exists.
   */
  region: ScwRegion
}


export interface UpdateJobDefinitionRequestCronScheduleConfig {
  schedule?: string | null
  timezone?: string | null
}


export interface UpdateJobDefinitionRequestUpdateRetryPolicy {
  maxRetries?: number | null
}


export interface UpdateTriggerRequestCronConfig {
  /**
   * CRON schedule in UNIX format.
   */
  schedule?: string | null
  /**
   * Time zone for the CRON schedule.
   */
  timezone?: string | null
  /**
   * Startup command that will be used by the triggered job.
   */
  startupCommand?: string[] | null
  /**
   * Arguments passed to the startup command used by the triggered job.
   */
  args?: string[] | null
}


export type CreateJobDefinitionRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * Name of the job definition.
   */
  name?: string | null
  /**
   * CPU limit of the job (in mvCPU).
   */
  cpuLimit: number
  /**
   * Memory limit of the job (in MiB).
   */
  memoryLimit: number
  /**
   * Local storage capacity of the job (in MiB).
   */
  localStorageCapacity: number
  /**
   * Image to use for the job.
   */
  imageUri: string
  /**
   * @deprecated Deprecated: please use startup_command instead.
   */
  command?: string | null
  /**
   * The main executable or entrypoint script to run.
If both command and startup_command are provided, only startup_command will be used.
   */
  startupCommand?: string[] | null
  /**
   * Passed to the startup command at runtime.
Environment variables and secrets can be included, and will be expanded before the arguments are used.
   */
  args?: string[] | null
  /**
   * UUID of the Scaleway Project containing the job.
   */
  projectId?: string | null
  /**
   * Environment variables of the job.
   */
  environmentVariables?: Record<string, string> | null
  /**
   * Description of the job.
   */
  description: string
  /**
   * Timeout of the job in seconds.
   */
  jobTimeout?: string | null
  /**
   * Configure a cron for the job.
   */
  cronSchedule?: CreateJobDefinitionRequestCronScheduleConfig | null
  /**
   * Retry policy upon a job failure.
   */
  retryPolicy?: RetryPolicy | null
  /**
   * The Private Network must belong to the same Project and region as the job.
   */
  privateNetworkId?: string | null
}


export type CreateSecretsRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * UUID of the job definition.
   */
  jobDefinitionId: string
  /**
   * List of secrets to inject into the job.
   */
  secrets: CreateSecretsRequestSecretConfig[]
}


export interface CreateSecretsResponse {
  /**
   * List of secrets created.
   */
  secrets: Secret[]
}


export type CreateTriggerRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * UUID of the job definition.
   */
  jobDefinitionId: string
  /**
   * Name of the trigger.
   */
  name: string
  /**
   * Configuration of the CRON trigger.
   *
   * One-of ('config'): at most one of 'cronConfig' could be set.
   */
  cronConfig?: CreateTriggerRequestCronConfig | null
}


export type DeleteJobDefinitionRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * UUID of the job definition to delete.
   */
  jobDefinitionId: string
}


export type DeleteSecretRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * UUID of the secret reference within the job.
   */
  secretId: string
}


export type DeleteTriggerRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * UUID of the trigger.
   */
  triggerId: string
}


export type GetJobDefinitionRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * UUID of the job definition to get.
   */
  jobDefinitionId: string
}


export type GetJobLimitsRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
}


export type GetJobRunRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * UUID of the job run to get.
   */
  jobRunId: string
}


export type GetSecretRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * UUID of the secret reference within the job.
   */
  secretId: string
}


export type GetTriggerRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * UUID of the trigger.
   */
  triggerId: string
}


export interface JobLimits {
  secretsPerJobDefinition: number
}


export type ListJobDefinitionsRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  page?: number | null
  pageSize?: number | null
  orderBy?: ListJobDefinitionsRequestOrderBy | null
  projectId?: string | null
  organizationId?: string | null
}


export interface ListJobDefinitionsResponse {
  jobDefinitions: JobDefinition[]
  totalCount: number
}


export type ListJobResourcesRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
}


export interface ListJobResourcesResponse {
  resources: Resource[]
}


export type ListJobRunsRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  page?: number | null
  pageSize?: number | null
  orderBy?: ListJobRunsRequestOrderBy | null
  jobDefinitionId?: string | null
  projectId?: string | null
  organizationId?: string | null
  state?: JobRunState | null
  states?: JobRunState[] | null
  reasons?: JobRunReason[] | null
}


export interface ListJobRunsResponse {
  jobRuns: JobRun[]
  totalCount: number
}


export type ListSecretsRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * UUID of the job definition.
   */
  jobDefinitionId: string
}


export interface ListSecretsResponse {
  /**
   * List of secret references within a job definition.
   */
  secrets: Secret[]
  /**
   * Total count of secret references within a job definition.
   */
  totalCount: number
}


export type ListTriggersRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * UUID of the job definition.
   */
  jobDefinitionId: string
  /**
   * Page number from paginated list of triggers.
   */
  page?: number | null
  /**
   * Number of triggers per page.
   */
  pageSize?: number | null
  /**
   * Sorting order of triggers.
   */
  orderBy?: ListTriggersRequestOrderBy | null
}


export interface ListTriggersResponse {
  /**
   * List of triggers.
   */
  triggers: Trigger[]
  /**
   * Total count of triggers.
   */
  totalCount: number
}


export type StartJobDefinitionRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * UUID of the job definition to start.
   */
  jobDefinitionId: string
  /**
   * @deprecated If empty or not defined, the image's default command is used.
Deprecated: please use startup_command instead.
   */
  command?: string | null
  /**
   * Overrides the default defined in the job image.
The main executable or entrypoint script to run.
If both command and startup_command are provided, only startup_command will be used.
   */
  startupCommand?: string[] | null
  /**
   * Overrides the default arguments defined in the job image.
Passed to the contextual startup command at runtime.
Environment variables and secrets can be included, and will be expanded before the arguments are used.
   */
  args?: string[] | null
  /**
   * Contextual environment variables for this specific job run.
   */
  environmentVariables?: Record<string, string> | null
  /**
   * Number of jobs to run.
   */
  replicas?: number | null
}


export interface StartJobDefinitionResponse {
  /**
   * List of started job runs.
   */
  jobRuns: JobRun[]
}


export type StopJobRunRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * UUID of the job run to stop.
   */
  jobRunId: string
}


export type UpdateJobDefinitionRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * UUID of the job definition to update.
   */
  jobDefinitionId: string
  /**
   * Name of the job definition.
   */
  name?: string | null
  /**
   * CPU limit of the job (in mvCPU).
   */
  cpuLimit?: number | null
  /**
   * Memory limit of the job (in MiB).
   */
  memoryLimit?: number | null
  /**
   * Local storage capacity of the job (in MiB).
   */
  localStorageCapacity?: number | null
  /**
   * Image to use for the job.
   */
  imageUri?: string | null
  /**
   * @deprecated Deprecated: please use startup_command instead.
   */
  command?: string | null
  /**
   * The main executable or entrypoint script to run.
If both command and startup_command are provided, only startup_command will be used.
   */
  startupCommand?: string[] | null
  /**
   * Passed to the startup command at runtime.
Environment variables and secrets can be included, and will be expanded before the arguments are used.
   */
  args?: string[] | null
  /**
   * Environment variables of the job.
   */
  environmentVariables?: Record<string, string> | null
  /**
   * Description of the job.
   */
  description?: string | null
  /**
   * Timeout of the job in seconds.
   */
  jobTimeout?: string | null
  /**
   * Configure a cron for the job.
   */
  cronSchedule?: UpdateJobDefinitionRequestCronScheduleConfig | null
  /**
   * Retry policy upon a job failure.
   */
  retryPolicy?: UpdateJobDefinitionRequestUpdateRetryPolicy | null
  /**
   * The Private Network must belong to the same Project and region as the job. Set to an empty string to disconnect the job.
   */
  privateNetworkId?: string | null
}


export type UpdateSecretRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * UUID of the secret reference within the job.
   */
  secretId: string
  /**
   * Version of the secret in Secret Manager.
   */
  secretManagerVersion?: string | null
  /**
   * Path of the secret to mount inside the job (either `path` or `env_var_name` must be set).
   *
   * One-of ('secretConfig'): at most one of 'path', 'envVarName' could be set.
   */
  path?: string | null
  /**
   * Environment variable name used to expose the secret inside the job (either `path` or `env_var_name` must be set).
   *
   * One-of ('secretConfig'): at most one of 'path', 'envVarName' could be set.
   */
  envVarName?: string | null
}


export type UpdateTriggerRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * UUID of the trigger.
   */
  triggerId: string
  /**
   * Name of the trigger.
   */
  name?: string | null
  /**
   * Configuration of the CRON trigger.
   *
   * One-of ('config'): at most one of 'cronConfig' could be set.
   */
  cronConfig?: UpdateTriggerRequestCronConfig | null
}


