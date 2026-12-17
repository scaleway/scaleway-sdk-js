// This file was automatically generated. DO NOT EDIT.
// If you have any remark or suggestion do not hesitate to open an issue.
import randomName from '@scaleway/random-name'
import { isJSONObject, marshalBlobToScwFile, marshalDecimal, marshalMoney, marshalScwFile, marshalTimeSeries, resolveOneOf, unmarshalArrayOfObject, unmarshalDate, unmarshalDecimal, unmarshalMapOfObject, unmarshalMoney, unmarshalScwFile, unmarshalServiceInfo, unmarshalTimeSeries, unmarshalTimeSeriesPoint } from '@scaleway/sdk-client'
import type { Zone as ScwZone, Region as ScwRegion, DefaultValues } from '@scaleway/sdk-client'
import type {
  Range,
  DedicatedConnection,
  BgpConfig,
  PartnerHost,
  SelfHost,
  Link,
  Partner,
  Pop,
  RoutingPolicy,
  ListDedicatedConnectionsResponse,
  ListLinksResponse,
  ListPartnersResponse,
  ListPopsResponse,
  ListRoutingPoliciesResponse,
  AttachRoutingPolicyRequest,
  AttachVpcRequest,
  CreateLinkRequest,
  CreateRoutingPolicyRequest,
  DetachRoutingPolicyRequest,
  SetRoutingPolicyRequest,
  UpdateLinkRequest,
  UpdateRoutingPolicyRequest,
} from './types.gen.js'

const unmarshalRange = (data: unknown): Range => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'Range' failed as data isn't a dictionary.`,
    )
  }

  return {
    end: data.end,
    start: data.start,
  } as Range
}

export const unmarshalDedicatedConnection = (data: unknown): DedicatedConnection => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'DedicatedConnection' failed as data isn't a dictionary.`,
    )
  }

  return {
    availableLinkBandwidths: data.available_link_bandwidths,
    bandwidthMbps: data.bandwidth_mbps,
    createdAt: unmarshalDate(data.created_at) ?? null,
    demarcationInfo: data.demarcation_info ?? null,
    id: data.id,
    name: data.name,
    organizationId: data.organization_id,
    popId: data.pop_id,
    projectId: data.project_id,
    region: data.region,
    srn: data.srn,
    status: data.status,
    tags: data.tags,
    updatedAt: unmarshalDate(data.updated_at) ?? null,
    vlanRange: data.vlan_range ? unmarshalRange(data.vlan_range) : null,
  } as DedicatedConnection
}

const unmarshalBgpConfig = (data: unknown): BgpConfig => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'BgpConfig' failed as data isn't a dictionary.`,
    )
  }

  return {
    asn: data.asn,
    ipv4: data.ipv4,
    ipv6: data.ipv6,
  } as BgpConfig
}

const unmarshalPartnerHost = (data: unknown): PartnerHost => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'PartnerHost' failed as data isn't a dictionary.`,
    )
  }

  return {
    disapprovedReason: data.disapproved_reason ?? null,
    l3Connectivity: data.l3_connectivity,
    pairingKey: data.pairing_key,
    partnerId: data.partner_id,
  } as PartnerHost
}

const unmarshalSelfHost = (data: unknown): SelfHost => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'SelfHost' failed as data isn't a dictionary.`,
    )
  }

  return {
    connectionId: data.connection_id,
  } as SelfHost
}

export const unmarshalLink = (data: unknown): Link => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'Link' failed as data isn't a dictionary.`,
    )
  }

  return {
    bandwidthMbps: data.bandwidth_mbps,
    bgpV4Status: data.bgp_v4_status,
    bgpV6Status: data.bgp_v6_status,
    createdAt: unmarshalDate(data.created_at) ?? null,
    enableRoutePropagation: data.enable_route_propagation,
    id: data.id,
    name: data.name,
    organizationId: data.organization_id,
    partner: data.partner ? unmarshalPartnerHost(data.partner) : null,
    peerBgpConfig: data.peer_bgp_config ? unmarshalBgpConfig(data.peer_bgp_config) : null,
    popId: data.pop_id,
    projectId: data.project_id,
    region: data.region,
    routingPolicyId: data.routing_policy_id ?? null,
    routingPolicyV4Id: data.routing_policy_v4_id ?? null,
    routingPolicyV6Id: data.routing_policy_v6_id ?? null,
    scwBgpConfig: data.scw_bgp_config ? unmarshalBgpConfig(data.scw_bgp_config) : null,
    self: data.self ? unmarshalSelfHost(data.self) : null,
    srn: data.srn,
    status: data.status,
    tags: data.tags,
    updatedAt: unmarshalDate(data.updated_at) ?? null,
    vlan: data.vlan,
    vpcId: data.vpc_id ?? null,
  } as Link
}

export const unmarshalPartner = (data: unknown): Partner => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'Partner' failed as data isn't a dictionary.`,
    )
  }

  return {
    contactEmail: data.contact_email,
    createdAt: unmarshalDate(data.created_at) ?? null,
    id: data.id,
    l3Connectivity: data.l3_connectivity,
    logoDarkUrl: data.logo_dark_url,
    logoUrl: data.logo_url,
    name: data.name,
    portalUrl: data.portal_url,
    region: data.region,
    srn: data.srn,
    updatedAt: unmarshalDate(data.updated_at) ?? null,
  } as Partner
}

export const unmarshalPop = (data: unknown): Pop => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'Pop' failed as data isn't a dictionary.`,
    )
  }

  return {
    address: data.address,
    availableLinkBandwidthsMbps: data.available_link_bandwidths_mbps,
    city: data.city,
    displayName: data.display_name,
    hostingProviderName: data.hosting_provider_name,
    id: data.id,
    logoUrl: data.logo_url,
    name: data.name,
    region: data.region,
    srn: data.srn,
  } as Pop
}

export const unmarshalRoutingPolicy = (data: unknown): RoutingPolicy => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'RoutingPolicy' failed as data isn't a dictionary.`,
    )
  }

  return {
    createdAt: unmarshalDate(data.created_at) ?? null,
    id: data.id,
    isIpv6: data.is_ipv6,
    name: data.name,
    organizationId: data.organization_id,
    prefixFilterIn: data.prefix_filter_in,
    prefixFilterOut: data.prefix_filter_out,
    projectId: data.project_id,
    region: data.region,
    srn: data.srn,
    tags: data.tags,
    updatedAt: unmarshalDate(data.updated_at) ?? null,
  } as RoutingPolicy
}

export const unmarshalListDedicatedConnectionsResponse = (data: unknown): ListDedicatedConnectionsResponse => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'ListDedicatedConnectionsResponse' failed as data isn't a dictionary.`,
    )
  }

  return {
    connections: unmarshalArrayOfObject(data.connections, unmarshalDedicatedConnection),
    totalCount: data.total_count,
  } as ListDedicatedConnectionsResponse
}

export const unmarshalListLinksResponse = (data: unknown): ListLinksResponse => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'ListLinksResponse' failed as data isn't a dictionary.`,
    )
  }

  return {
    links: unmarshalArrayOfObject(data.links, unmarshalLink),
    totalCount: data.total_count,
  } as ListLinksResponse
}

export const unmarshalListPartnersResponse = (data: unknown): ListPartnersResponse => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'ListPartnersResponse' failed as data isn't a dictionary.`,
    )
  }

  return {
    partners: unmarshalArrayOfObject(data.partners, unmarshalPartner),
    totalCount: data.total_count,
  } as ListPartnersResponse
}

export const unmarshalListPopsResponse = (data: unknown): ListPopsResponse => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'ListPopsResponse' failed as data isn't a dictionary.`,
    )
  }

  return {
    pops: unmarshalArrayOfObject(data.pops, unmarshalPop),
    totalCount: data.total_count,
  } as ListPopsResponse
}

export const unmarshalListRoutingPoliciesResponse = (data: unknown): ListRoutingPoliciesResponse => {
  if (!isJSONObject(data)) {
    throw new TypeError(
      `Unmarshalling the type 'ListRoutingPoliciesResponse' failed as data isn't a dictionary.`,
    )
  }

  return {
    routingPolicies: unmarshalArrayOfObject(data.routing_policies, unmarshalRoutingPolicy),
    totalCount: data.total_count,
  } as ListRoutingPoliciesResponse
}

export const marshalAttachRoutingPolicyRequest = (
  request: AttachRoutingPolicyRequest,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  routing_policy_id: request.routingPolicyId,
})

export const marshalAttachVpcRequest = (
  request: AttachVpcRequest,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  vpc_id: request.vpcId,
})

export const marshalCreateLinkRequest = (
  request: CreateLinkRequest,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  bandwidth_mbps: request.bandwidthMbps,
  name: request.name,
  peer_asn: request.peerAsn,
  pop_id: request.popId,
  project_id: request.projectId ?? defaults.defaultProjectId,
  routing_policy_v4_id: request.routingPolicyV4Id,
  routing_policy_v6_id: request.routingPolicyV6Id,
  tags: request.tags,
  vlan: request.vlan,  
  ...resolveOneOf([
    {param: 'connection_id',
      value: request.connectionId,
    },
    {param: 'partner_id',
      value: request.partnerId,
    },
  ]),
})

export const marshalCreateRoutingPolicyRequest = (
  request: CreateRoutingPolicyRequest,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  is_ipv6: request.isIpv6,
  name: request.name,
  prefix_filter_in: request.prefixFilterIn,
  prefix_filter_out: request.prefixFilterOut,
  project_id: request.projectId ?? defaults.defaultProjectId,
  tags: request.tags,
})

export const marshalDetachRoutingPolicyRequest = (
  request: DetachRoutingPolicyRequest,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  routing_policy_id: request.routingPolicyId,
})

export const marshalSetRoutingPolicyRequest = (
  request: SetRoutingPolicyRequest,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  routing_policy_id: request.routingPolicyId,
})

export const marshalUpdateLinkRequest = (
  request: UpdateLinkRequest,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  name: request.name,
  peer_asn: request.peerAsn,
  tags: request.tags,
})

export const marshalUpdateRoutingPolicyRequest = (
  request: UpdateRoutingPolicyRequest,
  defaults: DefaultValues,
): Record<string, unknown> => ({
  name: request.name,
  prefix_filter_in: request.prefixFilterIn,
  prefix_filter_out: request.prefixFilterOut,
  tags: request.tags,
})
