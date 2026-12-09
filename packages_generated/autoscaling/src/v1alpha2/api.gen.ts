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
import {GROUP_GROUP_TRANSIENT_STATUSES as GROUP_GROUP_TRANSIENT_STATUSES_AUTOSCALING,} from './content.gen.js'
import {
  marshalCreateGroupRequest,
  unmarshalGroup,
  unmarshalListAlertsResponse,
  unmarshalListGroupsResponse,
  unmarshalListLogsResponse,
  unmarshalListServersResponse,
  marshalUpdateGroupRequest,
} from './marshalling.gen.js'
import type {
  CreateGroupRequest,
  DeleteGroupRequest,
  GetGroupRequest,
  Group,
  ListAlertsRequest,
  ListAlertsResponse,
  ListGroupsRequest,
  ListGroupsResponse,
  ListLogsRequest,
  ListLogsResponse,
  ListServersRequest,
  ListServersResponse,
  RefreshGroupRequest,
  UpdateGroupRequest,
} from './types.gen.js'

const jsonContentHeaders = {
  'Content-Type': 'application/json; charset=utf-8',
}

/**
 * Autoscaling Groups API.
 */
export class API extends ParentAPI {
  /**
   * Locality of this API.
   * type ∈ {'zone','region','global','unspecified'}
   */
  public static readonly LOCALITY: ApiLocality =
    toApiLocality({
      zones: [
        'fr-par-1',
        'fr-par-2',
        'fr-par-3',
        'nl-ams-1',
        'nl-ams-2',
        'nl-ams-3',
        'pl-waw-1',
        'pl-waw-2',
        'pl-waw-3',
        'it-mil-1',
        'it-mil-2',
        'it-mil-3',
      ],
    })
  
  /**
   * List autoscaling groups. List all autoscaling groups in a project.
   *
   * @param request - The request {@link ListGroupsRequest}
   * @returns A Promise of ListGroupsResponse
   */
  listGroups = (request: Readonly<ListGroupsRequest> = {}, options?: RequestOptions) =>
    this.client.fetch<ListGroupsResponse>(
      {
        method: 'GET',
        path: `/autoscaling/v1alpha2/zones/${validatePathParam('zone', request.zone ?? this.client.settings.defaultZone)}/groups`,
        urlParams: urlParams(
          ['load_balancer_id', request.loadBalancerId],
          ['order_by', request.orderBy],
          ['page_size', request.pageSize ?? this.client.settings.defaultPageSize],
          ['page_token', request.pageToken],
          ['project_id', request.projectId ?? this.client.settings.defaultProjectId],
          ['template_id', request.templateId],
        ),
        signal: options?.signal,
      },
      unmarshalListGroupsResponse,
    )

  
  /**
   * Get an autoscaling group. Get details of a specified autoscaling group including its
configuration, current size, and status.
   *
   * @param request - The request {@link GetGroupRequest}
   * @returns A Promise of Group
   */
  getGroup = (request: Readonly<GetGroupRequest>, options?: RequestOptions) =>
    this.client.fetch<Group>(
      {
        method: 'GET',
        path: `/autoscaling/v1alpha2/zones/${validatePathParam('zone', request.zone ?? this.client.settings.defaultZone)}/groups/${validatePathParam('groupId', request.groupId)}`,
        signal: options?.signal,
      },
      unmarshalGroup,
    )
  
  /**
   * Waits for {@link Group} to be in a final state.
   *
   * @param request - The request {@link GetGroupRequest}
   * @param options - The waiting options
   * @returns A Promise of Group
   */
  waitForGroup = (
    request: Readonly<GetGroupRequest>,
    options?: Readonly<WaitForOptions<Group>>,
  ) =>
    waitForResource(
      options?.stop ?? (res => Promise.resolve(!GROUP_GROUP_TRANSIENT_STATUSES_AUTOSCALING.includes(res.status))),
      this.getGroup,
      request,
      options,
    )

  
  /**
   * Create an autoscaling group. Create a new autoscaling group with the specified configuration
including template, scaling policy, and optional load balancer
settings.
   *
   * @param request - The request {@link CreateGroupRequest}
   * @returns A Promise of Group
   */
  createGroup = (request: Readonly<CreateGroupRequest>, options?: RequestOptions) =>
    this.client.fetch<Group>(
      {
        body: JSON.stringify(
          marshalCreateGroupRequest(request, this.client.settings),
        ),
        headers: { ...jsonContentHeaders, ...options?.headers },
        method: 'POST',
        path: `/autoscaling/v1alpha2/zones/${validatePathParam('zone', request.zone ?? this.client.settings.defaultZone)}/groups`,
        signal: options?.signal,
      },
      unmarshalGroup,
    )

  
  /**
   * Refresh an autoscaling group. This will replace all the instances of the group.
Its main use case is applying changes if the instance template has been updated.
   *
   * @param request - The request {@link RefreshGroupRequest}
   * @returns A Promise of Group
   */
  refreshGroup = (request: Readonly<RefreshGroupRequest>, options?: RequestOptions) =>
    this.client.fetch<Group>(
      {
        body: '{}',
        headers: { ...jsonContentHeaders, ...options?.headers },
        method: 'POST',
        path: `/autoscaling/v1alpha2/zones/${validatePathParam('zone', request.zone ?? this.client.settings.defaultZone)}/groups/${validatePathParam('groupId', request.groupId)}/refresh`,
        signal: options?.signal,
      },
      unmarshalGroup,
    )

  
  /**
   * Update an autoscaling group. Update the configuration of a specified autoscaling group including
name, tags, template, scaling policy, and load balancer settings.
   *
   * @param request - The request {@link UpdateGroupRequest}
   * @returns A Promise of Group
   */
  updateGroup = (request: Readonly<UpdateGroupRequest>, options?: RequestOptions) =>
    this.client.fetch<Group>(
      {
        body: JSON.stringify(
          marshalUpdateGroupRequest(request, this.client.settings),
        ),
        headers: { ...jsonContentHeaders, ...options?.headers },
        method: 'PATCH',
        path: `/autoscaling/v1alpha2/zones/${validatePathParam('zone', request.zone ?? this.client.settings.defaultZone)}/groups/${validatePathParam('groupId', request.groupId)}`,
        signal: options?.signal,
      },
      unmarshalGroup,
    )

  
  /**
   * Delete an autoscaling group. Delete a specified autoscaling group and all its associated
resources.
   *
   * @param request - The request {@link DeleteGroupRequest}
   * @returns A Promise of Group
   */
  deleteGroup = (request: Readonly<DeleteGroupRequest>, options?: RequestOptions) =>
    this.client.fetch<Group>(
      {
        method: 'DELETE',
        path: `/autoscaling/v1alpha2/zones/${validatePathParam('zone', request.zone ?? this.client.settings.defaultZone)}/groups/${validatePathParam('groupId', request.groupId)}`,
        signal: options?.signal,
      },
      unmarshalGroup,
    )

  
  /**
   * List autoscaling group logs. List logs for a specified autoscaling group to view scaling events
and activities.
   *
   * @deprecated
   * @param request - The request {@link ListLogsRequest}
   * @returns A Promise of ListLogsResponse
   */
  listLogs = (request: Readonly<ListLogsRequest>, options?: RequestOptions) =>
    this.client.fetch<ListLogsResponse>(
      {
        method: 'GET',
        path: `/autoscaling/v1alpha2/zones/${validatePathParam('zone', request.zone ?? this.client.settings.defaultZone)}/logs`,
        urlParams: urlParams(
          ['end_time', request.endTime],
          ['group_id', request.groupId],
          ['page_size', request.pageSize ?? this.client.settings.defaultPageSize],
          ['page_token', request.pageToken],
          ['start_time', request.startTime],
        ),
        signal: options?.signal,
      },
      unmarshalListLogsResponse,
    )

  
  /**
   * List autoscaling group servers. List all Instances belonging to a specified autoscaling group.
   *
   * @param request - The request {@link ListServersRequest}
   * @returns A Promise of ListServersResponse
   */
  listServers = (request: Readonly<ListServersRequest>, options?: RequestOptions) =>
    this.client.fetch<ListServersResponse>(
      {
        method: 'GET',
        path: `/autoscaling/v1alpha2/zones/${validatePathParam('zone', request.zone ?? this.client.settings.defaultZone)}/servers`,
        urlParams: urlParams(
          ['group_id', request.groupId],
          ['page_size', request.pageSize ?? this.client.settings.defaultPageSize],
          ['page_token', request.pageToken],
        ),
        signal: options?.signal,
      },
      unmarshalListServersResponse,
    )

  
  /**
   * List autoscaling group alerts. List active and historical alerts for a specified autoscaling group.
   *
   * @param request - The request {@link ListAlertsRequest}
   * @returns A Promise of ListAlertsResponse
   */
  listAlerts = (request: Readonly<ListAlertsRequest> = {}, options?: RequestOptions) =>
    this.client.fetch<ListAlertsResponse>(
      {
        method: 'GET',
        path: `/autoscaling/v1alpha2/zones/${validatePathParam('zone', request.zone ?? this.client.settings.defaultZone)}/alerts`,
        urlParams: urlParams(
          ['page_size', request.pageSize ?? this.client.settings.defaultPageSize],
          ['page_token', request.pageToken],  
          ...Object.entries(resolveOneOf([
            {param: 'group_id',
              value: request.groupId,
            },
            {default: this.client.settings.defaultProjectId,param: 'project_id',
              value: request.projectId,
            },
          ])),
        ),
        signal: options?.signal,
      },
      unmarshalListAlertsResponse,
    )

  
}

