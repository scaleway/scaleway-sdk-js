// This file was automatically generated. DO NOT EDIT.
// If you have any remark or suggestion do not hesitate to open an issue.
import {
  API as ParentAPI,
  enrichForPagination,
  resolveOneOf,
  unmarshalServiceInfo,
  urlParams,
  validatePathParam,
  waitForResource,
  toApiLocality,
} from '@scaleway/sdk-client'
import type { Zone as ScwZone, Region as ScwRegion, ServiceInfo, WaitForOptions, ApiLocality, RequestOptions,} from '@scaleway/sdk-client'
import {BACKUP_TRANSIENT_STATUSES as BACKUP_TRANSIENT_STATUSES_WEBHOSTING,DOMAIN_AVAILABILITY_TRANSIENT_STATUSES as DOMAIN_AVAILABILITY_TRANSIENT_STATUSES_WEBHOSTING,DOMAIN_TRANSIENT_STATUSES as DOMAIN_TRANSIENT_STATUSES_WEBHOSTING,HOSTING_TRANSIENT_STATUSES as HOSTING_TRANSIENT_STATUSES_WEBHOSTING,PROGRESS_TRANSIENT_STATUSES as PROGRESS_TRANSIENT_STATUSES_WEBHOSTING,} from './content.gen.js'
import {
  unmarshalBackup,
  marshalBackupApiRestoreBackupItemsRequest,
  unmarshalCheckFreeDomainAvailabilityResponse,
  unmarshalCheckUserOwnsDomainResponse,
  unmarshalDatabase,
  marshalDatabaseApiAssignDatabaseUserRequest,
  marshalDatabaseApiChangeDatabaseUserPasswordRequest,
  marshalDatabaseApiCreateDatabaseRequest,
  marshalDatabaseApiCreateDatabaseUserRequest,
  marshalDatabaseApiUnassignDatabaseUserRequest,
  unmarshalDatabaseUser,
  marshalDnsApiCheckUserOwnsDomainRequest,
  marshalDnsApiSyncDomainDnsRecordsRequest,
  unmarshalDnsRecords,
  unmarshalDomain,
  marshalFreeDomainApiCheckFreeDomainAvailabilityRequest,
  unmarshalFtpAccount,
  marshalFtpAccountApiChangeFtpAccountPasswordRequest,
  marshalFtpAccountApiCreateFtpAccountRequest,
  unmarshalHosting,
  marshalHostingApiAddCustomDomainRequest,
  marshalHostingApiCreateHostingRequest,
  marshalHostingApiDeleteHostingDomainsRequest,
  marshalHostingApiMigrateControlPanelRequest,
  marshalHostingApiRemoveCustomDomainRequest,
  marshalHostingApiUpdateHostingFreeDomainRequest,
  marshalHostingApiUpdateHostingRequest,
  unmarshalHostingSummary,
  unmarshalListBackupItemsResponse,
  unmarshalListBackupsResponse,
  unmarshalListControlPanelsResponse,
  unmarshalListDatabaseUsersResponse,
  unmarshalListDatabasesResponse,
  unmarshalListFreeRootDomainsResponse,
  unmarshalListFtpAccountsResponse,
  unmarshalListHostingsResponse,
  unmarshalListMailAccountsResponse,
  unmarshalListOffersResponse,
  unmarshalListRecentProgressesResponse,
  unmarshalListWebsitesResponse,
  unmarshalMailAccount,
  marshalMailAccountApiChangeMailAccountPasswordRequest,
  marshalMailAccountApiCreateMailAccountRequest,
  marshalMailAccountApiRemoveMailAccountRequest,
  unmarshalProgress,
  unmarshalResetHostingPasswordResponse,
  unmarshalResourceSummary,
  unmarshalRestoreBackupItemsResponse,
  unmarshalRestoreBackupResponse,
  unmarshalSearchDomainsResponse,
  unmarshalSession,
  unmarshalWebsite,
  marshalWebsiteApiCreateWebsiteRequest,
} from './marshalling.gen.js'
import type {
  Backup,
  BackupApiGetBackupRequest,
  BackupApiGetProgressRequest,
  BackupApiListBackupItemsRequest,
  BackupApiListBackupsRequest,
  BackupApiListRecentProgressesRequest,
  BackupApiRestoreBackupItemsRequest,
  BackupApiRestoreBackupRequest,
  CheckFreeDomainAvailabilityResponse,
  CheckUserOwnsDomainResponse,
  ControlPanelApiListControlPanelsRequest,
  Database,
  DatabaseApiAssignDatabaseUserRequest,
  DatabaseApiChangeDatabaseUserPasswordRequest,
  DatabaseApiCreateDatabaseRequest,
  DatabaseApiCreateDatabaseUserRequest,
  DatabaseApiDeleteDatabaseRequest,
  DatabaseApiDeleteDatabaseUserRequest,
  DatabaseApiGetDatabaseRequest,
  DatabaseApiGetDatabaseUserRequest,
  DatabaseApiListDatabaseUsersRequest,
  DatabaseApiListDatabasesRequest,
  DatabaseApiUnassignDatabaseUserRequest,
  DatabaseUser,
  DnsApiCheckUserOwnsDomainRequest,
  DnsApiGetDomainDnsRecordsRequest,
  DnsApiGetDomainRequest,
  DnsApiSearchDomainsRequest,
  DnsApiSyncDomainDnsRecordsRequest,
  DnsRecords,
  Domain,
  FreeDomainApiCheckFreeDomainAvailabilityRequest,
  FreeDomainApiListFreeRootDomainsRequest,
  FtpAccount,
  FtpAccountApiChangeFtpAccountPasswordRequest,
  FtpAccountApiCreateFtpAccountRequest,
  FtpAccountApiListFtpAccountsRequest,
  FtpAccountApiRemoveFtpAccountRequest,
  Hosting,
  HostingApiAddCustomDomainRequest,
  HostingApiCreateHostingRequest,
  HostingApiCreateSessionRequest,
  HostingApiDeleteHostingDomainsRequest,
  HostingApiDeleteHostingRequest,
  HostingApiGetHostingRequest,
  HostingApiGetResourceSummaryRequest,
  HostingApiListHostingsRequest,
  HostingApiMigrateControlPanelRequest,
  HostingApiRemoveCustomDomainRequest,
  HostingApiResetHostingPasswordRequest,
  HostingApiResetHostingRequest,
  HostingApiUpdateHostingFreeDomainRequest,
  HostingApiUpdateHostingRequest,
  HostingSummary,
  ListBackupItemsResponse,
  ListBackupsResponse,
  ListControlPanelsResponse,
  ListDatabaseUsersResponse,
  ListDatabasesResponse,
  ListFreeRootDomainsResponse,
  ListFtpAccountsResponse,
  ListHostingsResponse,
  ListMailAccountsResponse,
  ListOffersResponse,
  ListRecentProgressesResponse,
  ListWebsitesResponse,
  MailAccount,
  MailAccountApiChangeMailAccountPasswordRequest,
  MailAccountApiCreateMailAccountRequest,
  MailAccountApiListMailAccountsRequest,
  MailAccountApiRemoveMailAccountRequest,
  OfferApiListOffersRequest,
  Progress,
  ResetHostingPasswordResponse,
  ResourceSummary,
  RestoreBackupItemsResponse,
  RestoreBackupResponse,
  SearchDomainsResponse,
  Session,
  Website,
  WebsiteApiCreateWebsiteRequest,
  WebsiteApiDeleteWebsiteRequest,
  WebsiteApiListWebsitesRequest,
  WebsiteApiResetWebsiteRequest,
} from './types.gen.js'

const jsonContentHeaders = {
  'Content-Type': 'application/json; charset=utf-8',
}

/**
 * Web Hosting backup API.

This API allows you to list and restore backups for your cPanel and WordPress Web Hosting service.
 */
export class BackupAPI extends ParentAPI {
  /**
   * Locality of this API.
   * type ∈ {'zone','region','global','unspecified'}
   */
  public static readonly LOCALITY: ApiLocality =
    toApiLocality({
      regions: [
        'fr-par',
        'nl-ams',
        'pl-waw',
      ],
    })
  
  protected pageOfListBackups = (request: Readonly<BackupApiListBackupsRequest>, options?: RequestOptions) =>
    this.client.fetch<ListBackupsResponse>(
      {
        method: 'GET',
        path: `/webhosting/v1/regions/${validatePathParam('region', request.region ?? this.client.settings.defaultRegion)}/hostings/${validatePathParam('hostingId', request.hostingId)}/backups`,
        urlParams: urlParams(
          ['order_by', request.orderBy],
          ['page', request.page],
          ['page_size', request.pageSize ?? this.client.settings.defaultPageSize],
        ),
        signal: options?.signal,
      },
      unmarshalListBackupsResponse,
    )
  
  /**
   * List all available backups for a hosting account.. List all available backups for a hosting account.
   *
   * @param request - The request {@link BackupApiListBackupsRequest}
   * @returns A Promise of ListBackupsResponse
   */
  listBackups = (request: Readonly<BackupApiListBackupsRequest>, options?: RequestOptions) =>
    enrichForPagination('backups', this.pageOfListBackups, request, options)

  
  /**
   * Get info about a backup specified by the backup ID.. Get info about a backup specified by the backup ID.
   *
   * @param request - The request {@link BackupApiGetBackupRequest}
   * @returns A Promise of Backup
   */
  getBackup = (request: Readonly<BackupApiGetBackupRequest>, options?: RequestOptions) =>
    this.client.fetch<Backup>(
      {
        method: 'GET',
        path: `/webhosting/v1/regions/${validatePathParam('region', request.region ?? this.client.settings.defaultRegion)}/hostings/${validatePathParam('hostingId', request.hostingId)}/backups/${validatePathParam('backupId', request.backupId)}`,
        signal: options?.signal,
      },
      unmarshalBackup,
    )
  
  /**
   * Waits for {@link Backup} to be in a final state.
   *
   * @param request - The request {@link BackupApiGetBackupRequest}
   * @param options - The waiting options
   * @returns A Promise of Backup
   */
  waitForBackup = (
    request: Readonly<BackupApiGetBackupRequest>,
    options?: Readonly<WaitForOptions<Backup>>,
  ) =>
    waitForResource(
      options?.stop ?? (res => Promise.resolve(!BACKUP_TRANSIENT_STATUSES_WEBHOSTING.includes(res.status))),
      this.getBackup,
      request,
      options,
    )

  
  /**
   * Restore an entire backup to your hosting environment.. Restore an entire backup to your hosting environment.
   *
   * @param request - The request {@link BackupApiRestoreBackupRequest}
   * @returns A Promise of RestoreBackupResponse
   */
  restoreBackup = (request: Readonly<BackupApiRestoreBackupRequest>, options?: RequestOptions) =>
    this.client.fetch<RestoreBackupResponse>(
      {
        body: '{}',
        headers: { ...jsonContentHeaders, ...options?.headers },
        method: 'POST',
        path: `/webhosting/v1/regions/${validatePathParam('region', request.region ?? this.client.settings.defaultRegion)}/hostings/${validatePathParam('hostingId', request.hostingId)}/backups/${validatePathParam('backupId', request.backupId)}/restore`,
        signal: options?.signal,
      },
      unmarshalRestoreBackupResponse,
    )

  
  /**
   * List items within a specific backup, grouped by type.. List items within a specific backup, grouped by type.
   *
   * @param request - The request {@link BackupApiListBackupItemsRequest}
   * @returns A Promise of ListBackupItemsResponse
   */
  listBackupItems = (request: Readonly<BackupApiListBackupItemsRequest>, options?: RequestOptions) =>
    this.client.fetch<ListBackupItemsResponse>(
      {
        method: 'GET',
        path: `/webhosting/v1/regions/${validatePathParam('region', request.region ?? this.client.settings.defaultRegion)}/hostings/${validatePathParam('hostingId', request.hostingId)}/backup-items`,
        urlParams: urlParams(
          ['backup_id', request.backupId],
        ),
        signal: options?.signal,
      },
      unmarshalListBackupItemsResponse,
    )

  
  /**
   * Restore specific items from a backup (e.g., a database or mailbox).. Restore specific items from a backup (e.g., a database or mailbox).
   *
   * @param request - The request {@link BackupApiRestoreBackupItemsRequest}
   * @returns A Promise of RestoreBackupItemsResponse
   */
  restoreBackupItems = (request: Readonly<BackupApiRestoreBackupItemsRequest>, options?: RequestOptions) =>
    this.client.fetch<RestoreBackupItemsResponse>(
      {
        body: JSON.stringify(
          marshalBackupApiRestoreBackupItemsRequest(request, this.client.settings),
        ),
        headers: { ...jsonContentHeaders, ...options?.headers },
        method: 'POST',
        path: `/webhosting/v1/regions/${validatePathParam('region', request.region ?? this.client.settings.defaultRegion)}/hostings/${validatePathParam('hostingId', request.hostingId)}/restore-backup-items`,
        signal: options?.signal,
      },
      unmarshalRestoreBackupItemsResponse,
    )

  
  /**
   * Retrieve detailed information about a specific progress by its ID.. Retrieve detailed information about a specific progress by its ID.
   *
   * @param request - The request {@link BackupApiGetProgressRequest}
   * @returns A Promise of Progress
   */
  getProgress = (request: Readonly<BackupApiGetProgressRequest>, options?: RequestOptions) =>
    this.client.fetch<Progress>(
      {
        method: 'GET',
        path: `/webhosting/v1/regions/${validatePathParam('region', request.region ?? this.client.settings.defaultRegion)}/hostings/${validatePathParam('hostingId', request.hostingId)}/progresses/${validatePathParam('progressId', request.progressId)}`,
        signal: options?.signal,
      },
      unmarshalProgress,
    )
  
  /**
   * Waits for {@link Progress} to be in a final state.
   *
   * @param request - The request {@link BackupApiGetProgressRequest}
   * @param options - The waiting options
   * @returns A Promise of Progress
   */
  waitForProgress = (
    request: Readonly<BackupApiGetProgressRequest>,
    options?: Readonly<WaitForOptions<Progress>>,
  ) =>
    waitForResource(
      options?.stop ?? (res => Promise.resolve(!PROGRESS_TRANSIENT_STATUSES_WEBHOSTING.includes(res.status))),
      this.getProgress,
      request,
      options,
    )

  
  /**
   * List recent progresses associated with a specific backup, grouped by type.. List recent progresses associated with a specific backup, grouped by type.
   *
   * @param request - The request {@link BackupApiListRecentProgressesRequest}
   * @returns A Promise of ListRecentProgressesResponse
   */
  listRecentProgresses = (request: Readonly<BackupApiListRecentProgressesRequest>, options?: RequestOptions) =>
    this.client.fetch<ListRecentProgressesResponse>(
      {
        method: 'GET',
        path: `/webhosting/v1/regions/${validatePathParam('region', request.region ?? this.client.settings.defaultRegion)}/hostings/${validatePathParam('hostingId', request.hostingId)}/progresses`,
        signal: options?.signal,
      },
      unmarshalListRecentProgressesResponse,
    )

  
}

/**
 * Web Hosting Control Panel API.

This API allows you to manage your Web Hosting services.
 */
export class ControlPanelAPI extends ParentAPI {
  /**
   * Locality of this API.
   * type ∈ {'zone','region','global','unspecified'}
   */
  public static readonly LOCALITY: ApiLocality =
    toApiLocality({
      regions: [
        'fr-par',
        'nl-ams',
        'pl-waw',
      ],
    })
  
  protected pageOfListControlPanels = (request: Readonly<ControlPanelApiListControlPanelsRequest> = {}, options?: RequestOptions) =>
    this.client.fetch<ListControlPanelsResponse>(
      {
        method: 'GET',
        path: `/webhosting/v1/regions/${validatePathParam('region', request.region ?? this.client.settings.defaultRegion)}/control-panels`,
        urlParams: urlParams(
          ['page', request.page],
          ['page_size', request.pageSize ?? this.client.settings.defaultPageSize],
        ),
        signal: options?.signal,
      },
      unmarshalListControlPanelsResponse,
    )
  
  /**
   * "List the control panels type: cpanel or plesk.".
   *
   * @param request - The request {@link ControlPanelApiListControlPanelsRequest}
   * @returns A Promise of ListControlPanelsResponse
   */
  listControlPanels = (request: Readonly<ControlPanelApiListControlPanelsRequest> = {}, options?: RequestOptions) =>
    enrichForPagination('controlPanels', this.pageOfListControlPanels, request, options)

  
}

/**
 * Web Hosting Database API.

This API allows you to manage your databases and database users for your Web Hosting services.
 */
export class DatabaseAPI extends ParentAPI {
  /**
   * Locality of this API.
   * type ∈ {'zone','region','global','unspecified'}
   */
  public static readonly LOCALITY: ApiLocality =
    toApiLocality({
      regions: [
        'fr-par',
        'nl-ams',
        'pl-waw',
      ],
    })
  
  /**
   * "Create a new database within your hosting plan".
   *
   * @param request - The request {@link DatabaseApiCreateDatabaseRequest}
   * @returns A Promise of Database
   */
  createDatabase = (request: Readonly<DatabaseApiCreateDatabaseRequest>, options?: RequestOptions) =>
    this.client.fetch<Database>(
      {
        body: JSON.stringify(
          marshalDatabaseApiCreateDatabaseRequest(request, this.client.settings),
        ),
        headers: { ...jsonContentHeaders, ...options?.headers },
        method: 'POST',
        path: `/webhosting/v1/regions/${validatePathParam('region', request.region ?? this.client.settings.defaultRegion)}/hostings/${validatePathParam('hostingId', request.hostingId)}/databases`,
        signal: options?.signal,
      },
      unmarshalDatabase,
    )

  
  protected pageOfListDatabases = (request: Readonly<DatabaseApiListDatabasesRequest>, options?: RequestOptions) =>
    this.client.fetch<ListDatabasesResponse>(
      {
        method: 'GET',
        path: `/webhosting/v1/regions/${validatePathParam('region', request.region ?? this.client.settings.defaultRegion)}/hostings/${validatePathParam('hostingId', request.hostingId)}/databases`,
        urlParams: urlParams(
          ['order_by', request.orderBy],
          ['page', request.page],
          ['page_size', request.pageSize ?? this.client.settings.defaultPageSize],
        ),
        signal: options?.signal,
      },
      unmarshalListDatabasesResponse,
    )
  
  /**
   * "List all databases within your hosting plan".
   *
   * @param request - The request {@link DatabaseApiListDatabasesRequest}
   * @returns A Promise of ListDatabasesResponse
   */
  listDatabases = (request: Readonly<DatabaseApiListDatabasesRequest>, options?: RequestOptions) =>
    enrichForPagination('databases', this.pageOfListDatabases, request, options)

  
  /**
   * "Get details of a database within your hosting plan".
   *
   * @param request - The request {@link DatabaseApiGetDatabaseRequest}
   * @returns A Promise of Database
   */
  getDatabase = (request: Readonly<DatabaseApiGetDatabaseRequest>, options?: RequestOptions) =>
    this.client.fetch<Database>(
      {
        method: 'GET',
        path: `/webhosting/v1/regions/${validatePathParam('region', request.region ?? this.client.settings.defaultRegion)}/hostings/${validatePathParam('hostingId', request.hostingId)}/databases/${validatePathParam('databaseName', request.databaseName)}`,
        signal: options?.signal,
      },
      unmarshalDatabase,
    )

  
  /**
   * "Delete a database within your hosting plan".
   *
   * @param request - The request {@link DatabaseApiDeleteDatabaseRequest}
   * @returns A Promise of Database
   */
  deleteDatabase = (request: Readonly<DatabaseApiDeleteDatabaseRequest>, options?: RequestOptions) =>
    this.client.fetch<Database>(
      {
        method: 'DELETE',
        path: `/webhosting/v1/regions/${validatePathParam('region', request.region ?? this.client.settings.defaultRegion)}/hostings/${validatePathParam('hostingId', request.hostingId)}/databases/${validatePathParam('databaseName', request.databaseName)}`,
        signal: options?.signal,
      },
      unmarshalDatabase,
    )

  
  /**
   * "Create a new database user".
   *
   * @param request - The request {@link DatabaseApiCreateDatabaseUserRequest}
   * @returns A Promise of DatabaseUser
   */
  createDatabaseUser = (request: Readonly<DatabaseApiCreateDatabaseUserRequest>, options?: RequestOptions) =>
    this.client.fetch<DatabaseUser>(
      {
        body: JSON.stringify(
          marshalDatabaseApiCreateDatabaseUserRequest(request, this.client.settings),
        ),
        headers: { ...jsonContentHeaders, ...options?.headers },
        method: 'POST',
        path: `/webhosting/v1/regions/${validatePathParam('region', request.region ?? this.client.settings.defaultRegion)}/hostings/${validatePathParam('hostingId', request.hostingId)}/databases-users`,
        signal: options?.signal,
      },
      unmarshalDatabaseUser,
    )

  
  protected pageOfListDatabaseUsers = (request: Readonly<DatabaseApiListDatabaseUsersRequest>, options?: RequestOptions) =>
    this.client.fetch<ListDatabaseUsersResponse>(
      {
        method: 'GET',
        path: `/webhosting/v1/regions/${validatePathParam('region', request.region ?? this.client.settings.defaultRegion)}/hostings/${validatePathParam('hostingId', request.hostingId)}/database-users`,
        urlParams: urlParams(
          ['order_by', request.orderBy],
          ['page', request.page],
          ['page_size', request.pageSize ?? this.client.settings.defaultPageSize],
        ),
        signal: options?.signal,
      },
      unmarshalListDatabaseUsersResponse,
    )
  
  /**
   * "List all database users".
   *
   * @param request - The request {@link DatabaseApiListDatabaseUsersRequest}
   * @returns A Promise of ListDatabaseUsersResponse
   */
  listDatabaseUsers = (request: Readonly<DatabaseApiListDatabaseUsersRequest>, options?: RequestOptions) =>
    enrichForPagination('users', this.pageOfListDatabaseUsers, request, options)

  
  /**
   * "Get details of a database user".
   *
   * @param request - The request {@link DatabaseApiGetDatabaseUserRequest}
   * @returns A Promise of DatabaseUser
   */
  getDatabaseUser = (request: Readonly<DatabaseApiGetDatabaseUserRequest>, options?: RequestOptions) =>
    this.client.fetch<DatabaseUser>(
      {
        method: 'GET',
        path: `/webhosting/v1/regions/${validatePathParam('region', request.region ?? this.client.settings.defaultRegion)}/hostings/${validatePathParam('hostingId', request.hostingId)}/databases-users/${validatePathParam('username', request.username)}`,
        signal: options?.signal,
      },
      unmarshalDatabaseUser,
    )

  
  /**
   * "Delete a database user".
   *
   * @param request - The request {@link DatabaseApiDeleteDatabaseUserRequest}
   * @returns A Promise of DatabaseUser
   */
  deleteDatabaseUser = (request: Readonly<DatabaseApiDeleteDatabaseUserRequest>, options?: RequestOptions) =>
    this.client.fetch<DatabaseUser>(
      {
        method: 'DELETE',
        path: `/webhosting/v1/regions/${validatePathParam('region', request.region ?? this.client.settings.defaultRegion)}/hostings/${validatePathParam('hostingId', request.hostingId)}/database-users/${validatePathParam('username', request.username)}`,
        signal: options?.signal,
      },
      unmarshalDatabaseUser,
    )

  
  /**
   * "Change the password of a database user".
   *
   * @param request - The request {@link DatabaseApiChangeDatabaseUserPasswordRequest}
   * @returns A Promise of DatabaseUser
   */
  changeDatabaseUserPassword = (request: Readonly<DatabaseApiChangeDatabaseUserPasswordRequest>, options?: RequestOptions) =>
    this.client.fetch<DatabaseUser>(
      {
        body: JSON.stringify(
          marshalDatabaseApiChangeDatabaseUserPasswordRequest(request, this.client.settings),
        ),
        headers: { ...jsonContentHeaders, ...options?.headers },
        method: 'POST',
        path: `/webhosting/v1/regions/${validatePathParam('region', request.region ?? this.client.settings.defaultRegion)}/hostings/${validatePathParam('hostingId', request.hostingId)}/databases-users/${validatePathParam('username', request.username)}/change-password`,
        signal: options?.signal,
      },
      unmarshalDatabaseUser,
    )

  
  /**
   * "Assign a database user to a database".
   *
   * @param request - The request {@link DatabaseApiAssignDatabaseUserRequest}
   * @returns A Promise of DatabaseUser
   */
  assignDatabaseUser = (request: Readonly<DatabaseApiAssignDatabaseUserRequest>, options?: RequestOptions) =>
    this.client.fetch<DatabaseUser>(
      {
        body: JSON.stringify(
          marshalDatabaseApiAssignDatabaseUserRequest(request, this.client.settings),
        ),
        headers: { ...jsonContentHeaders, ...options?.headers },
        method: 'POST',
        path: `/webhosting/v1/regions/${validatePathParam('region', request.region ?? this.client.settings.defaultRegion)}/hostings/${validatePathParam('hostingId', request.hostingId)}/databases/${validatePathParam('databaseName', request.databaseName)}/assign-user`,
        signal: options?.signal,
      },
      unmarshalDatabaseUser,
    )

  
  /**
   * "Unassign a database user from a database".
   *
   * @param request - The request {@link DatabaseApiUnassignDatabaseUserRequest}
   * @returns A Promise of DatabaseUser
   */
  unassignDatabaseUser = (request: Readonly<DatabaseApiUnassignDatabaseUserRequest>, options?: RequestOptions) =>
    this.client.fetch<DatabaseUser>(
      {
        body: JSON.stringify(
          marshalDatabaseApiUnassignDatabaseUserRequest(request, this.client.settings),
        ),
        headers: { ...jsonContentHeaders, ...options?.headers },
        method: 'POST',
        path: `/webhosting/v1/regions/${validatePathParam('region', request.region ?? this.client.settings.defaultRegion)}/hostings/${validatePathParam('hostingId', request.hostingId)}/databases/${validatePathParam('databaseName', request.databaseName)}/unassign-user`,
        signal: options?.signal,
      },
      unmarshalDatabaseUser,
    )

  
}

/**
 * Web Hosting Dns API.

This API allows you to manage your Web Hosting services.
 */
export class DnsAPI extends ParentAPI {
  /**
   * Locality of this API.
   * type ∈ {'zone','region','global','unspecified'}
   */
  public static readonly LOCALITY: ApiLocality =
    toApiLocality({
      regions: [
        'fr-par',
        'nl-ams',
        'pl-waw',
      ],
    })
  
  /**
   * Get DNS records. Get the set of DNS records of a specified domain associated with a Web Hosting plan's domain.
   *
   * @param request - The request {@link DnsApiGetDomainDnsRecordsRequest}
   * @returns A Promise of DnsRecords
   */
  getDomainDnsRecords = (request: Readonly<DnsApiGetDomainDnsRecordsRequest>, options?: RequestOptions) =>
    this.client.fetch<DnsRecords>(
      {
        method: 'GET',
        path: `/webhosting/v1/regions/${validatePathParam('region', request.region ?? this.client.settings.defaultRegion)}/domains/${validatePathParam('domain', request.domain)}/dns-records`,
        signal: options?.signal,
      },
      unmarshalDnsRecords,
    )

  
  /**
   * Check whether you own this domain or not.. Check whether you own this domain or not.
   *
   * @deprecated
   * @param request - The request {@link DnsApiCheckUserOwnsDomainRequest}
   * @returns A Promise of CheckUserOwnsDomainResponse
   */
  checkUserOwnsDomain = (request: Readonly<DnsApiCheckUserOwnsDomainRequest>, options?: RequestOptions) =>
    this.client.fetch<CheckUserOwnsDomainResponse>(
      {
        body: JSON.stringify(
          marshalDnsApiCheckUserOwnsDomainRequest(request, this.client.settings),
        ),
        headers: { ...jsonContentHeaders, ...options?.headers },
        method: 'POST',
        path: `/webhosting/v1/regions/${validatePathParam('region', request.region ?? this.client.settings.defaultRegion)}/domains/${validatePathParam('domain', request.domain)}/check-ownership`,
        signal: options?.signal,
      },
      unmarshalCheckUserOwnsDomainResponse,
    )

  
  /**
   * Synchronize your DNS records on the Elements Console and on cPanel.. Synchronize your DNS records on the Elements Console and on cPanel.
   *
   * @param request - The request {@link DnsApiSyncDomainDnsRecordsRequest}
   * @returns A Promise of DnsRecords
   */
  syncDomainDnsRecords = (request: Readonly<DnsApiSyncDomainDnsRecordsRequest>, options?: RequestOptions) =>
    this.client.fetch<DnsRecords>(
      {
        body: JSON.stringify(
          marshalDnsApiSyncDomainDnsRecordsRequest(request, this.client.settings),
        ),
        headers: { ...jsonContentHeaders, ...options?.headers },
        method: 'POST',
        path: `/webhosting/v1/regions/${validatePathParam('region', request.region ?? this.client.settings.defaultRegion)}/domains/${validatePathParam('domain', request.domain)}/sync-domain-dns-records`,
        signal: options?.signal,
      },
      unmarshalDnsRecords,
    )

  
  /**
   * Search for available domains based on domain name.. Search for available domains based on domain name.
   *
   * @param request - The request {@link DnsApiSearchDomainsRequest}
   * @returns A Promise of SearchDomainsResponse
   */
  searchDomains = (request: Readonly<DnsApiSearchDomainsRequest>, options?: RequestOptions) =>
    this.client.fetch<SearchDomainsResponse>(
      {
        method: 'GET',
        path: `/webhosting/v1/regions/${validatePathParam('region', request.region ?? this.client.settings.defaultRegion)}/search-domains`,
        urlParams: urlParams(
          ['domain_name', request.domainName],
          ['project_id', request.projectId ?? this.client.settings.defaultProjectId],
        ),
        signal: options?.signal,
      },
      unmarshalSearchDomainsResponse,
    )

  
  /**
   * Retrieve detailed information about a specific domain, including its status, DNS configuration, and ownership.. Retrieve detailed information about a specific domain, including its status, DNS configuration, and ownership.
   *
   * @param request - The request {@link DnsApiGetDomainRequest}
   * @returns A Promise of Domain
   */
  getDomain = (request: Readonly<DnsApiGetDomainRequest>, options?: RequestOptions) =>
    this.client.fetch<Domain>(
      {
        method: 'GET',
        path: `/webhosting/v1/regions/${validatePathParam('region', request.region ?? this.client.settings.defaultRegion)}/domains/${validatePathParam('domainName', request.domainName)}`,
        urlParams: urlParams(
          ['project_id', request.projectId ?? this.client.settings.defaultProjectId],
        ),
        signal: options?.signal,
      },
      unmarshalDomain,
    )
  
  /**
   * Waits for {@link Domain} to be in a final state.
   *
   * @param request - The request {@link DnsApiGetDomainRequest}
   * @param options - The waiting options
   * @returns A Promise of Domain
   */
  waitForDomain = (
    request: Readonly<DnsApiGetDomainRequest>,
    options?: Readonly<WaitForOptions<Domain>>,
  ) =>
    waitForResource(
      options?.stop ?? (res => Promise.resolve(!DOMAIN_TRANSIENT_STATUSES_WEBHOSTING.includes(res.status))),
      this.getDomain,
      request,
      options,
    )

  
}

/**
 * Web Hosting Offer API.

This API allows you to manage your offer for your Web Hosting services.
 */
export class OfferAPI extends ParentAPI {
  /**
   * Locality of this API.
   * type ∈ {'zone','region','global','unspecified'}
   */
  public static readonly LOCALITY: ApiLocality =
    toApiLocality({
      regions: [
        'fr-par',
        'nl-ams',
        'pl-waw',
      ],
    })
  
  protected pageOfListOffers = (request: Readonly<OfferApiListOffersRequest> = {}, options?: RequestOptions) =>
    this.client.fetch<ListOffersResponse>(
      {
        method: 'GET',
        path: `/webhosting/v1/regions/${validatePathParam('region', request.region ?? this.client.settings.defaultRegion)}/offers`,
        urlParams: urlParams(
          ['control_panels', request.controlPanels],
          ['hosting_id', request.hostingId],
          ['order_by', request.orderBy],
          ['page', request.page],
          ['page_size', request.pageSize ?? this.client.settings.defaultPageSize],
        ),
        signal: options?.signal,
      },
      unmarshalListOffersResponse,
    )
  
  /**
   * List all available hosting offers along with their specific options.. List all available hosting offers along with their specific options.
   *
   * @param request - The request {@link OfferApiListOffersRequest}
   * @returns A Promise of ListOffersResponse
   */
  listOffers = (request: Readonly<OfferApiListOffersRequest> = {}, options?: RequestOptions) =>
    enrichForPagination('offers', this.pageOfListOffers, request, options)

  
}

/**
 * Web Hosting API.

This API allows you to manage your Web Hosting services.
 */
export class HostingAPI extends ParentAPI {
  /**
   * Locality of this API.
   * type ∈ {'zone','region','global','unspecified'}
   */
  public static readonly LOCALITY: ApiLocality =
    toApiLocality({
      regions: [
        'fr-par',
        'nl-ams',
        'pl-waw',
      ],
    })
  
  /**
   * Order a Web Hosting plan. Order a Web Hosting plan, specifying the offer type required via the `offer_id` parameter.
   *
   * @param request - The request {@link HostingApiCreateHostingRequest}
   * @returns A Promise of Hosting
   */
  createHosting = (request: Readonly<HostingApiCreateHostingRequest>, options?: RequestOptions) =>
    this.client.fetch<Hosting>(
      {
        body: JSON.stringify(
          marshalHostingApiCreateHostingRequest(request, this.client.settings),
        ),
        headers: { ...jsonContentHeaders, ...options?.headers },
        method: 'POST',
        path: `/webhosting/v1/regions/${validatePathParam('region', request.region ?? this.client.settings.defaultRegion)}/hostings`,
        signal: options?.signal,
      },
      unmarshalHosting,
    )

  
  protected pageOfListHostings = (request: Readonly<HostingApiListHostingsRequest> = {}, options?: RequestOptions) =>
    this.client.fetch<ListHostingsResponse>(
      {
        method: 'GET',
        path: `/webhosting/v1/regions/${validatePathParam('region', request.region ?? this.client.settings.defaultRegion)}/hostings`,
        urlParams: urlParams(
          ['control_panels', request.controlPanels],
          ['domain', request.domain],
          ['order_by', request.orderBy],
          ['organization_id', request.organizationId],
          ['page', request.page],
          ['page_size', request.pageSize ?? this.client.settings.defaultPageSize],
          ['project_id', request.projectId],
          ['statuses', request.statuses],
          ['subdomain', request.subdomain],
          ['tags', request.tags],
        ),
        signal: options?.signal,
      },
      unmarshalListHostingsResponse,
    )
  
  /**
   * List all Web Hosting plans. List all of your existing Web Hosting plans. Various filters are available to limit the results, including filtering by domain, status, tag and Project ID.
   *
   * @param request - The request {@link HostingApiListHostingsRequest}
   * @returns A Promise of ListHostingsResponse
   */
  listHostings = (request: Readonly<HostingApiListHostingsRequest> = {}, options?: RequestOptions) =>
    enrichForPagination('hostings', this.pageOfListHostings, request, options)

  
  /**
   * Get a Web Hosting plan. Get the details of one of your existing Web Hosting plans, specified by its `hosting_id`.
   *
   * @param request - The request {@link HostingApiGetHostingRequest}
   * @returns A Promise of Hosting
   */
  getHosting = (request: Readonly<HostingApiGetHostingRequest>, options?: RequestOptions) =>
    this.client.fetch<Hosting>(
      {
        method: 'GET',
        path: `/webhosting/v1/regions/${validatePathParam('region', request.region ?? this.client.settings.defaultRegion)}/hostings/${validatePathParam('hostingId', request.hostingId)}`,
        signal: options?.signal,
      },
      unmarshalHosting,
    )
  
  /**
   * Waits for {@link Hosting} to be in a final state.
   *
   * @param request - The request {@link HostingApiGetHostingRequest}
   * @param options - The waiting options
   * @returns A Promise of Hosting
   */
  waitForHosting = (
    request: Readonly<HostingApiGetHostingRequest>,
    options?: Readonly<WaitForOptions<Hosting>>,
  ) =>
    waitForResource(
      options?.stop ?? (res => Promise.resolve(!HOSTING_TRANSIENT_STATUSES_WEBHOSTING.includes(res.status))),
      this.getHosting,
      request,
      options,
    )

  
  /**
   * Update a Web Hosting plan. Update the details of one of your existing Web Hosting plans, specified by its `hosting_id`. You can update parameters including the contact email address, tags, options and offer.
   *
   * @param request - The request {@link HostingApiUpdateHostingRequest}
   * @returns A Promise of Hosting
   */
  updateHosting = (request: Readonly<HostingApiUpdateHostingRequest>, options?: RequestOptions) =>
    this.client.fetch<Hosting>(
      {
        body: JSON.stringify(
          marshalHostingApiUpdateHostingRequest(request, this.client.settings),
        ),
        headers: { ...jsonContentHeaders, ...options?.headers },
        method: 'PATCH',
        path: `/webhosting/v1/regions/${validatePathParam('region', request.region ?? this.client.settings.defaultRegion)}/hostings/${validatePathParam('hostingId', request.hostingId)}`,
        signal: options?.signal,
      },
      unmarshalHosting,
    )

  
  /**
   * Delete a Web Hosting plan. Delete a Web Hosting plan, specified by its `hosting_id`. Note that deletion is not immediate: it will take place at the end of the calendar month, after which time your Web Hosting plan and all its data (files and emails) will be irreversibly lost.
   *
   * @param request - The request {@link HostingApiDeleteHostingRequest}
   * @returns A Promise of Hosting
   */
  deleteHosting = (request: Readonly<HostingApiDeleteHostingRequest>, options?: RequestOptions) =>
    this.client.fetch<Hosting>(
      {
        method: 'DELETE',
        path: `/webhosting/v1/regions/${validatePathParam('region', request.region ?? this.client.settings.defaultRegion)}/hostings/${validatePathParam('hostingId', request.hostingId)}`,
        signal: options?.signal,
      },
      unmarshalHosting,
    )

  
  /**
   * Create a user session.
   *
   * @param request - The request {@link HostingApiCreateSessionRequest}
   * @returns A Promise of Session
   */
  createSession = (request: Readonly<HostingApiCreateSessionRequest>, options?: RequestOptions) =>
    this.client.fetch<Session>(
      {
        body: '{}',
        headers: { ...jsonContentHeaders, ...options?.headers },
        method: 'POST',
        path: `/webhosting/v1/regions/${validatePathParam('region', request.region ?? this.client.settings.defaultRegion)}/hostings/${validatePathParam('hostingId', request.hostingId)}/sessions`,
        signal: options?.signal,
      },
      unmarshalSession,
    )

  
  /**
   * Reset a Web Hosting plan password.
   *
   * @param request - The request {@link HostingApiResetHostingPasswordRequest}
   * @returns A Promise of ResetHostingPasswordResponse
   */
  resetHostingPassword = (request: Readonly<HostingApiResetHostingPasswordRequest>, options?: RequestOptions) =>
    this.client.fetch<ResetHostingPasswordResponse>(
      {
        body: '{}',
        headers: { ...jsonContentHeaders, ...options?.headers },
        method: 'POST',
        path: `/webhosting/v1/regions/${validatePathParam('region', request.region ?? this.client.settings.defaultRegion)}/hostings/${validatePathParam('hostingId', request.hostingId)}/reset-password`,
        signal: options?.signal,
      },
      unmarshalResetHostingPasswordResponse,
    )

  
  /**
   * Get the total counts of websites, databases, email accounts, and FTP accounts of a Web Hosting plan.
   *
   * @param request - The request {@link HostingApiGetResourceSummaryRequest}
   * @returns A Promise of ResourceSummary
   */
  getResourceSummary = (request: Readonly<HostingApiGetResourceSummaryRequest>, options?: RequestOptions) =>
    this.client.fetch<ResourceSummary>(
      {
        method: 'GET',
        path: `/webhosting/v1/regions/${validatePathParam('region', request.region ?? this.client.settings.defaultRegion)}/hostings/${validatePathParam('hostingId', request.hostingId)}/resource-summary`,
        signal: options?.signal,
      },
      unmarshalResourceSummary,
    )

  
  /**
   * Attach a custom domain to a webhosting as an alias to the main domain.
   *
   * @param request - The request {@link HostingApiAddCustomDomainRequest}
   * @returns A Promise of HostingSummary
   */
  addCustomDomain = (request: Readonly<HostingApiAddCustomDomainRequest>, options?: RequestOptions) =>
    this.client.fetch<HostingSummary>(
      {
        body: JSON.stringify(
          marshalHostingApiAddCustomDomainRequest(request, this.client.settings),
        ),
        headers: { ...jsonContentHeaders, ...options?.headers },
        method: 'POST',
        path: `/webhosting/v1/regions/${validatePathParam('region', request.region ?? this.client.settings.defaultRegion)}/hostings/${validatePathParam('hostingId', request.hostingId)}/add-custom-domain`,
        signal: options?.signal,
      },
      unmarshalHostingSummary,
    )

  
  /**
   * Detach a custom domain from a webhosting.
   *
   * @param request - The request {@link HostingApiRemoveCustomDomainRequest}
   * @returns A Promise of HostingSummary
   */
  removeCustomDomain = (request: Readonly<HostingApiRemoveCustomDomainRequest>, options?: RequestOptions) =>
    this.client.fetch<HostingSummary>(
      {
        body: JSON.stringify(
          marshalHostingApiRemoveCustomDomainRequest(request, this.client.settings),
        ),
        headers: { ...jsonContentHeaders, ...options?.headers },
        method: 'POST',
        path: `/webhosting/v1/regions/${validatePathParam('region', request.region ?? this.client.settings.defaultRegion)}/hostings/${validatePathParam('hostingId', request.hostingId)}/remove-custom-domain`,
        signal: options?.signal,
      },
      unmarshalHostingSummary,
    )

  
  /**
   * Migrate a hosting to a new control panel.. Migrate a hosting to a new control panel.
   *
   * @param request - The request {@link HostingApiMigrateControlPanelRequest}
   * @returns A Promise of HostingSummary
   */
  migrateControlPanel = (request: Readonly<HostingApiMigrateControlPanelRequest>, options?: RequestOptions) =>
    this.client.fetch<HostingSummary>(
      {
        body: JSON.stringify(
          marshalHostingApiMigrateControlPanelRequest(request, this.client.settings),
        ),
        headers: { ...jsonContentHeaders, ...options?.headers },
        method: 'POST',
        path: `/webhosting/v1/regions/${validatePathParam('region', request.region ?? this.client.settings.defaultRegion)}/hostings/${validatePathParam('hostingId', request.hostingId)}/migrate-control-panel`,
        signal: options?.signal,
      },
      unmarshalHostingSummary,
    )

  
  /**
   * Reset a Web Hosting plan. Reset a Web Hosting plan to its initial state, specified by its `hosting_id`. This permanently deletes all hosting data including files, databases and emails. The hosting will be re-provisioned.
   *
   * @param request - The request {@link HostingApiResetHostingRequest}
   * @returns A Promise of Hosting
   */
  resetHosting = (request: Readonly<HostingApiResetHostingRequest>, options?: RequestOptions) =>
    this.client.fetch<Hosting>(
      {
        body: '{}',
        headers: { ...jsonContentHeaders, ...options?.headers },
        method: 'POST',
        path: `/webhosting/v1/regions/${validatePathParam('region', request.region ?? this.client.settings.defaultRegion)}/hostings/${validatePathParam('hostingId', request.hostingId)}/reset`,
        signal: options?.signal,
      },
      unmarshalHosting,
    )

  
  /**
   * Delete domains from a Web Hosting plan. Remove one or more domains from a Web Hosting plan, specified by its `hosting_id`. This permanently deletes the domains and all services tied to them, including mailboxes, FTP accounts and DNS zones.
   *
   * @param request - The request {@link HostingApiDeleteHostingDomainsRequest}
   * @returns A Promise of Hosting
   */
  deleteHostingDomains = (request: Readonly<HostingApiDeleteHostingDomainsRequest>, options?: RequestOptions) =>
    this.client.fetch<Hosting>(
      {
        body: JSON.stringify(
          marshalHostingApiDeleteHostingDomainsRequest(request, this.client.settings),
        ),
        headers: { ...jsonContentHeaders, ...options?.headers },
        method: 'POST',
        path: `/webhosting/v1/regions/${validatePathParam('region', request.region ?? this.client.settings.defaultRegion)}/hostings/${validatePathParam('hostingId', request.hostingId)}/delete-domains`,
        signal: options?.signal,
      },
      unmarshalHosting,
    )

  
  /**
   * Update the free domain of a Web Hosting plan. Change the free domain associated with a Web Hosting plan, specified by its `hosting_id`.
   *
   * @param request - The request {@link HostingApiUpdateHostingFreeDomainRequest}
   * @returns A Promise of Hosting
   */
  updateHostingFreeDomain = (request: Readonly<HostingApiUpdateHostingFreeDomainRequest>, options?: RequestOptions) =>
    this.client.fetch<Hosting>(
      {
        body: JSON.stringify(
          marshalHostingApiUpdateHostingFreeDomainRequest(request, this.client.settings),
        ),
        headers: { ...jsonContentHeaders, ...options?.headers },
        method: 'PATCH',
        path: `/webhosting/v1/regions/${validatePathParam('region', request.region ?? this.client.settings.defaultRegion)}/hostings/${validatePathParam('hostingId', request.hostingId)}/update-free-domain`,
        signal: options?.signal,
      },
      unmarshalHosting,
    )

  
}

/**
 * Web Hosting free domain API.

This API allows you to list and check a free domain's validity.
 */
export class FreeDomainAPI extends ParentAPI {
  /**
   * Locality of this API.
   * type ∈ {'zone','region','global','unspecified'}
   */
  public static readonly LOCALITY: ApiLocality =
    toApiLocality({
      regions: [
        'fr-par',
        'nl-ams',
        'pl-waw',
      ],
    })
  
  /**
   * Check whether a given slug and free domain combination is available.. Check whether a given slug and free domain combination is available.
   *
   * @param request - The request {@link FreeDomainApiCheckFreeDomainAvailabilityRequest}
   * @returns A Promise of CheckFreeDomainAvailabilityResponse
   */
  checkFreeDomainAvailability = (request: Readonly<FreeDomainApiCheckFreeDomainAvailabilityRequest>, options?: RequestOptions) =>
    this.client.fetch<CheckFreeDomainAvailabilityResponse>(
      {
        body: JSON.stringify(
          marshalFreeDomainApiCheckFreeDomainAvailabilityRequest(request, this.client.settings),
        ),
        headers: { ...jsonContentHeaders, ...options?.headers },
        method: 'POST',
        path: `/webhosting/v1/regions/${validatePathParam('region', request.region ?? this.client.settings.defaultRegion)}/free-domains/check-availability`,
        signal: options?.signal,
      },
      unmarshalCheckFreeDomainAvailabilityResponse,
    )

  
  protected pageOfListFreeRootDomains = (request: Readonly<FreeDomainApiListFreeRootDomainsRequest> = {}, options?: RequestOptions) =>
    this.client.fetch<ListFreeRootDomainsResponse>(
      {
        method: 'GET',
        path: `/webhosting/v1/regions/${validatePathParam('region', request.region ?? this.client.settings.defaultRegion)}/free-domains/root-domains`,
        urlParams: urlParams(
          ['page', request.page],
          ['page_size', request.pageSize ?? this.client.settings.defaultPageSize],
        ),
        signal: options?.signal,
      },
      unmarshalListFreeRootDomainsResponse,
    )
  
  /**
   * Retrieve the list of free root domains available for a Web Hosting.. Retrieve the list of free root domains available for a Web Hosting.
   *
   * @param request - The request {@link FreeDomainApiListFreeRootDomainsRequest}
   * @returns A Promise of ListFreeRootDomainsResponse
   */
  listFreeRootDomains = (request: Readonly<FreeDomainApiListFreeRootDomainsRequest> = {}, options?: RequestOptions) =>
    enrichForPagination('rootDomains', this.pageOfListFreeRootDomains, request, options)

  
}

/**
 * Web Hosting FTP Account API.

This API allows you to manage your FTP accounts for your Web Hosting services.
 */
export class FtpAccountAPI extends ParentAPI {
  /**
   * Locality of this API.
   * type ∈ {'zone','region','global','unspecified'}
   */
  public static readonly LOCALITY: ApiLocality =
    toApiLocality({
      regions: [
        'fr-par',
        'nl-ams',
        'pl-waw',
      ],
    })
  
  /**
   * Create a new FTP account within your hosting plan.. Create a new FTP account within your hosting plan.
   *
   * @param request - The request {@link FtpAccountApiCreateFtpAccountRequest}
   * @returns A Promise of FtpAccount
   */
  createFtpAccount = (request: Readonly<FtpAccountApiCreateFtpAccountRequest>, options?: RequestOptions) =>
    this.client.fetch<FtpAccount>(
      {
        body: JSON.stringify(
          marshalFtpAccountApiCreateFtpAccountRequest(request, this.client.settings),
        ),
        headers: { ...jsonContentHeaders, ...options?.headers },
        method: 'POST',
        path: `/webhosting/v1/regions/${validatePathParam('region', request.region ?? this.client.settings.defaultRegion)}/hostings/${validatePathParam('hostingId', request.hostingId)}/ftp-accounts`,
        signal: options?.signal,
      },
      unmarshalFtpAccount,
    )

  
  protected pageOfListFtpAccounts = (request: Readonly<FtpAccountApiListFtpAccountsRequest>, options?: RequestOptions) =>
    this.client.fetch<ListFtpAccountsResponse>(
      {
        method: 'GET',
        path: `/webhosting/v1/regions/${validatePathParam('region', request.region ?? this.client.settings.defaultRegion)}/hostings/${validatePathParam('hostingId', request.hostingId)}/ftp-accounts`,
        urlParams: urlParams(
          ['domain', request.domain],
          ['order_by', request.orderBy],
          ['page', request.page],
          ['page_size', request.pageSize ?? this.client.settings.defaultPageSize],
        ),
        signal: options?.signal,
      },
      unmarshalListFtpAccountsResponse,
    )
  
  /**
   * List all FTP accounts within your hosting plan.. List all FTP accounts within your hosting plan.
   *
   * @param request - The request {@link FtpAccountApiListFtpAccountsRequest}
   * @returns A Promise of ListFtpAccountsResponse
   */
  listFtpAccounts = (request: Readonly<FtpAccountApiListFtpAccountsRequest>, options?: RequestOptions) =>
    enrichForPagination('ftpAccounts', this.pageOfListFtpAccounts, request, options)

  
  /**
   * Delete a specific FTP account within your hosting plan.. Delete a specific FTP account within your hosting plan.
   *
   * @param request - The request {@link FtpAccountApiRemoveFtpAccountRequest}
   * @returns A Promise of FtpAccount
   */
  removeFtpAccount = (request: Readonly<FtpAccountApiRemoveFtpAccountRequest>, options?: RequestOptions) =>
    this.client.fetch<FtpAccount>(
      {
        method: 'DELETE',
        path: `/webhosting/v1/regions/${validatePathParam('region', request.region ?? this.client.settings.defaultRegion)}/hostings/${validatePathParam('hostingId', request.hostingId)}/ftp-accounts/${validatePathParam('username', request.username)}`,
        signal: options?.signal,
      },
      unmarshalFtpAccount,
    )

  
  changeFtpAccountPassword = (request: Readonly<FtpAccountApiChangeFtpAccountPasswordRequest>, options?: RequestOptions) =>
    this.client.fetch<FtpAccount>(
      {
        body: JSON.stringify(
          marshalFtpAccountApiChangeFtpAccountPasswordRequest(request, this.client.settings),
        ),
        headers: { ...jsonContentHeaders, ...options?.headers },
        method: 'POST',
        path: `/webhosting/v1/regions/${validatePathParam('region', request.region ?? this.client.settings.defaultRegion)}/hostings/${validatePathParam('hostingId', request.hostingId)}/ftp-accounts/${validatePathParam('username', request.username)}/change-password`,
        signal: options?.signal,
      },
      unmarshalFtpAccount,
    )

  
}

/**
 * Web Hosting Mail Account API.

This API allows you to manage your mail accounts for your Web Hosting services.
 */
export class MailAccountAPI extends ParentAPI {
  /**
   * Locality of this API.
   * type ∈ {'zone','region','global','unspecified'}
   */
  public static readonly LOCALITY: ApiLocality =
    toApiLocality({
      regions: [
        'fr-par',
        'nl-ams',
        'pl-waw',
      ],
    })
  
  /**
   * Create a new mail account within your hosting plan.. Create a new mail account within your hosting plan.
   *
   * @param request - The request {@link MailAccountApiCreateMailAccountRequest}
   * @returns A Promise of MailAccount
   */
  createMailAccount = (request: Readonly<MailAccountApiCreateMailAccountRequest>, options?: RequestOptions) =>
    this.client.fetch<MailAccount>(
      {
        body: JSON.stringify(
          marshalMailAccountApiCreateMailAccountRequest(request, this.client.settings),
        ),
        headers: { ...jsonContentHeaders, ...options?.headers },
        method: 'POST',
        path: `/webhosting/v1/regions/${validatePathParam('region', request.region ?? this.client.settings.defaultRegion)}/hostings/${validatePathParam('hostingId', request.hostingId)}/mail-accounts`,
        signal: options?.signal,
      },
      unmarshalMailAccount,
    )

  
  protected pageOfListMailAccounts = (request: Readonly<MailAccountApiListMailAccountsRequest>, options?: RequestOptions) =>
    this.client.fetch<ListMailAccountsResponse>(
      {
        method: 'GET',
        path: `/webhosting/v1/regions/${validatePathParam('region', request.region ?? this.client.settings.defaultRegion)}/hostings/${validatePathParam('hostingId', request.hostingId)}/mail-accounts`,
        urlParams: urlParams(
          ['domain', request.domain],
          ['order_by', request.orderBy],
          ['page', request.page],
          ['page_size', request.pageSize ?? this.client.settings.defaultPageSize],
        ),
        signal: options?.signal,
      },
      unmarshalListMailAccountsResponse,
    )
  
  /**
   * List all mail accounts within your hosting plan.. List all mail accounts within your hosting plan.
   *
   * @param request - The request {@link MailAccountApiListMailAccountsRequest}
   * @returns A Promise of ListMailAccountsResponse
   */
  listMailAccounts = (request: Readonly<MailAccountApiListMailAccountsRequest>, options?: RequestOptions) =>
    enrichForPagination('mailAccounts', this.pageOfListMailAccounts, request, options)

  
  /**
   * Delete a mail account within your hosting plan.. Delete a mail account within your hosting plan.
   *
   * @param request - The request {@link MailAccountApiRemoveMailAccountRequest}
   * @returns A Promise of MailAccount
   */
  removeMailAccount = (request: Readonly<MailAccountApiRemoveMailAccountRequest>, options?: RequestOptions) =>
    this.client.fetch<MailAccount>(
      {
        body: JSON.stringify(
          marshalMailAccountApiRemoveMailAccountRequest(request, this.client.settings),
        ),
        headers: { ...jsonContentHeaders, ...options?.headers },
        method: 'POST',
        path: `/webhosting/v1/regions/${validatePathParam('region', request.region ?? this.client.settings.defaultRegion)}/hostings/${validatePathParam('hostingId', request.hostingId)}/remove-mail-account`,
        signal: options?.signal,
      },
      unmarshalMailAccount,
    )

  
  /**
   * Update the password of a mail account within your hosting plan.. Update the password of a mail account within your hosting plan.
   *
   * @param request - The request {@link MailAccountApiChangeMailAccountPasswordRequest}
   * @returns A Promise of MailAccount
   */
  changeMailAccountPassword = (request: Readonly<MailAccountApiChangeMailAccountPasswordRequest>, options?: RequestOptions) =>
    this.client.fetch<MailAccount>(
      {
        body: JSON.stringify(
          marshalMailAccountApiChangeMailAccountPasswordRequest(request, this.client.settings),
        ),
        headers: { ...jsonContentHeaders, ...options?.headers },
        method: 'POST',
        path: `/webhosting/v1/regions/${validatePathParam('region', request.region ?? this.client.settings.defaultRegion)}/hostings/${validatePathParam('hostingId', request.hostingId)}/change-mail-password`,
        signal: options?.signal,
      },
      unmarshalMailAccount,
    )

  
}

/**
 * Web Hosting Website API.

This API allows you to manage your websites for your Web Hosting services.
 */
export class WebsiteAPI extends ParentAPI {
  /**
   * Locality of this API.
   * type ∈ {'zone','region','global','unspecified'}
   */
  public static readonly LOCALITY: ApiLocality =
    toApiLocality({
      regions: [
        'fr-par',
        'nl-ams',
        'pl-waw',
      ],
    })
  
  protected pageOfListWebsites = (request: Readonly<WebsiteApiListWebsitesRequest>, options?: RequestOptions) =>
    this.client.fetch<ListWebsitesResponse>(
      {
        method: 'GET',
        path: `/webhosting/v1/regions/${validatePathParam('region', request.region ?? this.client.settings.defaultRegion)}/hostings/${validatePathParam('hostingId', request.hostingId)}/websites`,
        urlParams: urlParams(
          ['order_by', request.orderBy],
          ['page', request.page],
          ['page_size', request.pageSize ?? this.client.settings.defaultPageSize],
        ),
        signal: options?.signal,
      },
      unmarshalListWebsitesResponse,
    )
  
  /**
   * List all websites for a specific hosting.. List all websites for a specific hosting.
   *
   * @param request - The request {@link WebsiteApiListWebsitesRequest}
   * @returns A Promise of ListWebsitesResponse
   */
  listWebsites = (request: Readonly<WebsiteApiListWebsitesRequest>, options?: RequestOptions) =>
    enrichForPagination('websites', this.pageOfListWebsites, request, options)

  
  /**
   * Create a new website and attach it to a webhosting.
   *
   * @param request - The request {@link WebsiteApiCreateWebsiteRequest}
   * @returns A Promise of Website
   */
  createWebsite = (request: Readonly<WebsiteApiCreateWebsiteRequest>, options?: RequestOptions) =>
    this.client.fetch<Website>(
      {
        body: JSON.stringify(
          marshalWebsiteApiCreateWebsiteRequest(request, this.client.settings),
        ),
        headers: { ...jsonContentHeaders, ...options?.headers },
        method: 'POST',
        path: `/webhosting/v1/regions/${validatePathParam('region', request.region ?? this.client.settings.defaultRegion)}/hostings/${validatePathParam('hostingId', request.hostingId)}/websites`,
        signal: options?.signal,
      },
      unmarshalWebsite,
    )

  
  /**
   * Delete a website from a webhosting.
   *
   * @param request - The request {@link WebsiteApiDeleteWebsiteRequest}
   */
  deleteWebsite = (request: Readonly<WebsiteApiDeleteWebsiteRequest>, options?: RequestOptions) =>
    this.client.fetch<void>(
      {
        method: 'DELETE',
        path: `/webhosting/v1/regions/${validatePathParam('region', request.region ?? this.client.settings.defaultRegion)}/hostings/${validatePathParam('hostingId', request.hostingId)}/websites/${validatePathParam('domainName', request.domainName)}`,
        signal: options?.signal,
      },
    )

  
  /**
   * Delete a website's content, all files and directories. This. Permanently deletes data including files and configurations. The
website will display the default welcome page.
   *
   * @param request - The request {@link WebsiteApiResetWebsiteRequest}
   * @returns A Promise of Website
   */
  resetWebsite = (request: Readonly<WebsiteApiResetWebsiteRequest>, options?: RequestOptions) =>
    this.client.fetch<Website>(
      {
        body: '{}',
        headers: { ...jsonContentHeaders, ...options?.headers },
        method: 'POST',
        path: `/webhosting/v1/regions/${validatePathParam('region', request.region ?? this.client.settings.defaultRegion)}/hostings/${validatePathParam('hostingId', request.hostingId)}/websites/${validatePathParam('domainName', request.domainName)}/reset`,
        signal: options?.signal,
      },
      unmarshalWebsite,
    )

  
}

