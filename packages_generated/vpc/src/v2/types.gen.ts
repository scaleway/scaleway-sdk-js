// This file was automatically generated. DO NOT EDIT.
// If you have any remark or suggestion do not hesitate to open an issue.
import type { Decimal, Money, ServiceInfo, Region as ScwRegion, ScwFile, TimeSeries, Zone as ScwZone} from '@scaleway/sdk-client'


export type AclRuleProtocol =
  | 'ANY'
  | 'TCP'
  | 'UDP'
  | 'ICMP'

export type Action =
  | 'unknown_action'
  | 'accept'
  | 'drop'

export type ListIngressRulesRequestOrderBy =
  | 'created_at_asc'
  | 'created_at_desc'
  | 'source_asc'
  | 'source_desc'
  | 'prefix_len_asc'
  | 'prefix_len_desc'

export type ListPrivateNetworksRequestOrderBy =
  | 'created_at_asc'
  | 'created_at_desc'
  | 'name_asc'
  | 'name_desc'

export type ListSubnetOverlapsRequestOrderBy =
  | 'subnet_asc'
  | 'subnet_desc'
  | 'target_subnet_asc'
  | 'target_subnet_desc'

export type ListSubnetsRequestOrderBy =
  | 'created_at_asc'
  | 'created_at_desc'

export type ListVPCConnectorsRequestOrderBy =
  | 'created_at_asc'
  | 'created_at_desc'
  | 'name_asc'
  | 'name_desc'

export type ListVPCsRequestOrderBy =
  | 'created_at_asc'
  | 'created_at_desc'
  | 'name_asc'
  | 'name_desc'

export type RouteType =
  | 'unknown_route_type'
  | 'subnet'
  | 'default'
  | 'custom'
  | 'interlink'
  | 's2s_vpn'
  | 'pgwy_vpc'

export type VPCConnectorStatus =
  | 'unknown_vpc_connector_status'
  | 'orphan'
  | 'peered'
  | 'conflict'

export interface Subnet {
  /**
   * ID of the subnet.
   */
  id: string
  /**
   * The SRN of the subnet.
   */
  srn: string
  /**
   * Subnet creation date.
   */
  createdAt?: Date | null
  /**
   * Subnet last modification date.
   */
  updatedAt?: Date | null
  /**
   * Subnet CIDR.
   */
  subnet: string
  /**
   * Scaleway Project the subnet belongs to.
   */
  projectId: string
  /**
   * Private Network the subnet belongs to.
   */
  privateNetworkId: string
  /**
   * VPC the subnet belongs to.
   */
  vpcId: string
  /**
   * Region in which the Subnet can be used.
   */
  region: ScwRegion
}


export interface PrivateNetwork {
  /**
   * Private Network ID.
   */
  id: string
  /**
   * The SRN of the private network.
   */
  srn: string
  /**
   * Private Network name.
   */
  name: string
  /**
   * Scaleway Organization the Private Network belongs to.
   */
  organizationId: string
  /**
   * Scaleway Project the Private Network belongs to.
   */
  projectId: string
  /**
   * Region in which the Private Network is available.
   */
  region: ScwRegion
  /**
   * Tags of the Private Network.
   */
  tags: string[]
  /**
   * Date the Private Network was created.
   */
  createdAt?: Date | null
  /**
   * Date the Private Network was last modified.
   */
  updatedAt?: Date | null
  /**
   * Private Network subnets.
   */
  subnets: Subnet[]
  /**
   * VPC the Private Network belongs to.
   */
  vpcId: string
  /**
   * Defines whether managed DHCP is enabled for this Private Network.
   */
  dhcpEnabled: boolean
  /**
   * Defines whether default v4 and v6 routes are propagated for this Private Network.
   */
  defaultRoutePropagationEnabled: boolean
  /**
   * Defines whether this Private Network is enabled for Object Storage private access.
   */
  hasObjectStoragePrivateAccess: boolean
}


export interface Route {
  /**
   * Route ID.
   */
  id: string
  /**
   * The SRN of the route.
   */
  srn: string
  /**
   * Route description.
   */
  description: string
  /**
   * Tags of the Route.
   */
  tags: string[]
  /**
   * VPC the Route belongs to.
   */
  vpcId: string
  /**
   * Destination of the Route.
   */
  destination: string
  /**
   * ID of the nexthop resource.
   */
  nexthopResourceId?: string | null
  /**
   * ID of the nexthop private network.
   */
  nexthopPrivateNetworkId?: string | null
  /**
   * ID of the nexthop VPC connector.
   */
  nexthopVpcConnectorId?: string | null
  /**
   * Date the Route was created.
   */
  createdAt?: Date | null
  /**
   * Date the Route was last modified.
   */
  updatedAt?: Date | null
  /**
   * Defines whether the route can be modified or deleted by the user.
   */
  isReadOnly: boolean
  /**
   * Type of the Route.
   */
  type?: RouteType | null
  /**
   * Region of the Route.
   */
  region: ScwRegion
}


export interface VPCConnectorPeerInfo {
  organizationId: string
  projectId: string
  vpcName: string
}


export interface AclRule {
  /**
   * Protocol to which this rule applies.
   */
  protocol: AclRuleProtocol
  /**
   * Source IP range to which this rule applies (CIDR notation with subnet mask).
   */
  source: string
  /**
   * Starting port of the source port range to which this rule applies (inclusive).
   */
  srcPortLow: number
  /**
   * Ending port of the source port range to which this rule applies (inclusive).
   */
  srcPortHigh: number
  /**
   * Destination IP range to which this rule applies (CIDR notation with subnet mask).
   */
  destination: string
  /**
   * Starting port of the destination port range to which this rule applies (inclusive).
   */
  dstPortLow: number
  /**
   * Ending port of the destination port range to which this rule applies (inclusive).
   */
  dstPortHigh: number
  /**
   * Policy to apply to the packet.
   */
  action: Action
  /**
   * Rule description.
   */
  description?: string | null
}


export interface IngressRule {
  /**
   * ID of the ingress rule.
   */
  id: string
  /**
   * The SRN of the ingress rule.
   */
  srn: string
  /**
   * ID of the VPC this rule belongs to.
   */
  vpcId: string
  /**
   * Date the ingress rule was created.
   */
  createdAt?: Date | null
  /**
   * Date the ingress rule was last modified.
   */
  updatedAt?: Date | null
  /**
   * Whether this rule applies to IPv4 or IPv6 traffic.
   */
  isIpv6: boolean
  /**
   * Source network to apply this rule on.
   */
  source: string
  /**
   * IP of the local resource to redirect ingress traffic to.
   */
  nexthopResourceIp: string
  /**
   * ID of the Private Network the destination resource is in.
   */
  nexthopPrivateNetworkId: string
  /**
   * Description of this ingress rule.
   */
  description?: string | null
  /**
   * Tags of this ingress rule.
   */
  tags: string[]
  /**
   * Scaleway Organization the ingress rule belongs to.
   */
  organizationId: string
  /**
   * Scaleway Project the ingress rule belongs to.
   */
  projectId: string
  /**
   * Region of the ingress rule.
   */
  region: ScwRegion
}


export interface ListSubnetOverlapsResponseSubnetOverlap {
  subnetId: string
  subnet: string
  targetSubnetId: string
  targetSubnet: string
}


export interface VPCConnector {
  /**
   * VPC connector ID.
   */
  id: string
  /**
   * The SRN of the VPC connector.
   */
  srn: string
  /**
   * VPC connector name.
   */
  name: string
  /**
   * Scaleway Organization the VPC connector belongs to.
   */
  organizationId: string
  /**
   * Scaleway Project the VPC connector belongs to.
   */
  projectId: string
  /**
   * VPC the VPC connector belongs to (origin VPC).
   */
  vpcId: string
  /**
   * VPC with which the VPC connector is peered (target VPC).
   */
  targetVpcId: string
  /**
   * Status of the VPC connector.
   */
  status: VPCConnectorStatus
  /**
   * Peer info of target VPC. Available when status is Peered.
   */
  peerInfo?: VPCConnectorPeerInfo | null
  /**
   * Region of the VPC connector.
   */
  region: ScwRegion
  /**
   * Tags for the VPC connector.
   */
  tags: string[]
  /**
   * Date the VPC connector was created.
   */
  createdAt?: Date | null
  /**
   * Date the VPC connector was last modified.
   */
  updatedAt?: Date | null
}


export interface VPC {
  /**
   * VPC ID.
   */
  id: string
  /**
   * The SRN of the VPC.
   */
  srn: string
  /**
   * VPC name.
   */
  name: string
  /**
   * Scaleway Organization the VPC belongs to.
   */
  organizationId: string
  /**
   * Scaleway Project the VPC belongs to.
   */
  projectId: string
  /**
   * Region of the VPC.
   */
  region: ScwRegion
  /**
   * Tags for the VPC.
   */
  tags: string[]
  /**
   * Defines whether the VPC is the default one for its Project.
   */
  isDefault: boolean
  /**
   * Date the VPC was created.
   */
  createdAt?: Date | null
  /**
   * Date the VPC was last modified.
   */
  updatedAt?: Date | null
  /**
   * Number of Private Networks within this VPC.
   */
  privateNetworkCount: number
  /**
   * Defines whether the VPC routes traffic between its Private Networks.
   */
  routingEnabled: boolean
  /**
   * Defines whether the VPC advertises custom routes between its Private Networks.
   */
  customRoutesPropagationEnabled: boolean
  /**
   * Defines whether the VPC allows packets from peered VPCs to transit through.
   */
  transitivityEnabled: boolean
  /**
   * Defines whether the Object Storage private access is enabled for the VPC.
   */
  objectStoragePrivateAccessEnabled: boolean
}


export type AddPrivateNetworkObjectStoragePrivateAccessRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * ID of the VPC containing the Object Storage private access.
   */
  vpcId: string
  /**
   * ID of the Private Network to add to the Object Storage private access.
   */
  privateNetworkId: string
}


export interface AddPrivateNetworkObjectStoragePrivateAccessResponse {
  /**
   * ID of the VPC containing the Object Storage private access.
   */
  vpcId: string
  /**
   * IDs of the Private Networks associated with the Object Storage private access.
   */
  privateNetworkIds: string[]
}


export type CreateIngressRuleRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * ID of the VPC this rule will belong to.
   */
  vpcId: string
  /**
   * Source network to match ingress traffic on. Can be IPv6 or IPv4.
   */
  source: string
  /**
   * IP of the local resource to redirect ingress traffic to. IP version must be consistent with the source network.
   */
  nexthopResourceIp: string
  /**
   * ID of the Private Network the destination resource is in.
   */
  nexthopPrivateNetworkId: string
  /**
   * Description for this ingress rule.
   */
  description?: string | null
  /**
   * Tags for this ingress rule.
   */
  tags?: string[] | null
}


export type CreatePrivateNetworkRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * Name for the Private Network.
   */
  name?: string | null
  /**
   * Scaleway Project in which to create the Private Network.
   */
  projectId?: string | null
  /**
   * Tags for the Private Network.
   */
  tags?: string[] | null
  /**
   * Private Network subnets CIDR.
   */
  subnets?: string[] | null
  /**
   * VPC in which to create the Private Network.
   */
  vpcId?: string | null
  /**
   * Defines whether default v4 and v6 routes are propagated for this Private Network.
   */
  defaultRoutePropagationEnabled: boolean
}


export type CreateRouteRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * Route description.
   */
  description: string
  /**
   * Tags of the Route.
   */
  tags?: string[] | null
  /**
   * VPC the Route belongs to.
   */
  vpcId: string
  /**
   * Destination of the Route.
   */
  destination: string
  /**
   * ID of the nexthop resource.
   */
  nexthopResourceId?: string | null
  /**
   * ID of the nexthop private network.
   */
  nexthopPrivateNetworkId?: string | null
  /**
   * ID of the nexthop VPC Connector.
   */
  nexthopVpcConnectorId?: string | null
}


export type CreateVPCConnectorRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * Name for the VPC connector.
   */
  name?: string | null
  /**
   * Tags for the VPC connector.
   */
  tags?: string[] | null
  /**
   * VPC ID to filter for. Only connectors belonging to this VPC will be returned.
   */
  vpcId: string
  /**
   * Target VPC ID to filter for. Only connectors belonging to this target VPC will be returned.
   */
  targetVpcId: string
}


export type CreateVPCRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * Name for the VPC.
   */
  name?: string | null
  /**
   * Scaleway Project in which to create the VPC.
   */
  projectId?: string | null
  /**
   * Tags for the VPC.
   */
  tags?: string[] | null
  /**
   * Enable routing between Private Networks in the VPC.
   */
  enableRouting: boolean
  /**
   * Enable packets from peered VPCs to transit through this VPC.
   */
  enableTransitivity: boolean
}


export type DeleteIngressRuleRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * ID of the ingress rule to delete.
   */
  ruleId: string
}


export type DeletePrivateNetworkObjectStoragePrivateAccessRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * ID of the VPC containing the Object Storage private access.
   */
  vpcId: string
  /**
   * ID of the Private Network to remove from the Object Storage private access.
   */
  privateNetworkId: string
}


export type DeletePrivateNetworkRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * Private Network ID.
   */
  privateNetworkId: string
}


export type DeleteRouteRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * Route ID.
   */
  routeId: string
}


export type DeleteVPCConnectorRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * VPC connector ID.
   */
  vpcConnectorId: string
}


export type DeleteVPCRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * VPC ID.
   */
  vpcId: string
}


export type DisableObjectStoragePrivateAccessRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * ID of the VPC for which to disable Object Storage private access.
   */
  vpcId: string
}


export type EnableCustomRoutesPropagationRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * VPC ID.
   */
  vpcId: string
}


export type EnableDHCPRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * Private Network ID.
   */
  privateNetworkId: string
}


export type EnableObjectStoragePrivateAccessRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * ID of the VPC for which to enable Object Storage private access.
   */
  vpcId: string
  /**
   * IDs of the Private Networks for which to enable Object Storage private access.
   */
  privateNetworkIds?: string[] | null
}


export type EnableRoutingRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * VPC ID.
   */
  vpcId: string
}


export type GetAclRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * ID of the Network ACL's VPC.
   */
  vpcId: string
  /**
   * Defines whether this set of ACL rules is for IPv6 (false = IPv4). Each Network ACL can have rules for only one IP type.
   */
  isIpv6: boolean
}


export interface GetAclResponse {
  rules: AclRule[]
  defaultPolicy: Action
}


export type GetIngressRuleRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * ID of the ingress rule to return.
   */
  ruleId: string
}


export type GetPrivateNetworkRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * Private Network ID.
   */
  privateNetworkId: string
}


export type GetRouteRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * Route ID.
   */
  routeId: string
}


export type GetVPCConnectorRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * VPC connector ID.
   */
  vpcConnectorId: string
}


export type GetVPCRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * VPC ID.
   */
  vpcId: string
}


export type ListIngressRulesRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * Sort order of the returned ingress rules.
   */
  orderBy?: ListIngressRulesRequestOrderBy | null
  /**
   * Page number to return, from the paginated results.
   */
  page?: number | null
  /**
   * Maximum number of ingress rules to return per page.
   */
  pageSize?: number | null
  /**
   * ID of the VPC to filter for.
   */
  vpcId?: string | null
  /**
   * Next hop IP to filter for.
   */
  nexthopResourceIp?: string | null
  /**
   * Next hop Private Network ID to filter for. Only ingress rules with this Private Network as next hop will be returned.
   */
  nexthopPrivateNetworkId?: string | null
  /**
   * Whether to return only IPv4 or IPv6 ingress rules.
   */
  isIpv6?: boolean | null
  /**
   * Tags to filter for. Only ingress rules with one or more matching tags will be returned.
   */
  tags?: string[] | null
  /**
   * Organization ID to filter for. Only ingress rules belonging to this Organization will be returned.
   */
  organizationId?: string | null
  /**
   * Project ID to filter for. Only ingress rules belonging to this Project will be returned.
   */
  projectId?: string | null
}


export interface ListIngressRulesResponse {
  rules: IngressRule[]
  totalCount: number
}


export type ListPrivateNetworksRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * Sort order of the returned Private Networks.
   */
  orderBy?: ListPrivateNetworksRequestOrderBy | null
  /**
   * Page number to return, from the paginated results.
   */
  page?: number | null
  /**
   * Maximum number of Private Networks to return per page.
   */
  pageSize?: number | null
  /**
   * Name to filter for. Only Private Networks with names containing this string will be returned.
   */
  name?: string | null
  /**
   * Tags to filter for. Only Private Networks with one or more matching tags will be returned.
   */
  tags?: string[] | null
  /**
   * Organization ID to filter for. Only Private Networks belonging to this Organization will be returned.
   */
  organizationId?: string | null
  /**
   * Project ID to filter for. Only Private Networks belonging to this Project will be returned.
   */
  projectId?: string | null
  /**
   * Private Network IDs to filter for. Only Private Networks with one of these IDs will be returned.
   */
  privateNetworkIds?: string[] | null
  /**
   * VPC ID to filter for. Only Private Networks belonging to this VPC will be returned.
   */
  vpcId?: string | null
  /**
   * DHCP status to filter for. When true, only Private Networks with managed DHCP enabled will be returned.
   */
  dhcpEnabled?: boolean | null
  /**
   * Filter by whether Object Storage private access is enabled. When set, only matching Private Networks will be returned.
   */
  objectStoragePrivateAccessEnabled?: boolean | null
}


export interface ListPrivateNetworksResponse {
  privateNetworks: PrivateNetwork[]
  totalCount: number
}


export type ListSubnetOverlapsRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * VPC Peering connector ID.
   */
  vpcConnectorId: string
  /**
   * Sort order of the returned Subnet overlaps.
   */
  orderBy?: ListSubnetOverlapsRequestOrderBy | null
  /**
   * Page number to return, from the paginated results.
   */
  page?: number | null
  /**
   * Maximum number of Subnet overlaps to return per page.
   */
  pageSize?: number | null
}


export interface ListSubnetOverlapsResponse {
  subnetOverlaps: ListSubnetOverlapsResponseSubnetOverlap[]
  totalCount: number
}


export type ListSubnetsRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * Sort order of the returned subnets.
   */
  orderBy?: ListSubnetsRequestOrderBy | null
  /**
   * Page number to return, from the paginated results.
   */
  page?: number | null
  /**
   * Maximum number of Private Networks to return per page.
   */
  pageSize?: number | null
  /**
   * Organization ID to filter for. Only subnets belonging to this Organization will be returned.
   */
  organizationId?: string | null
  /**
   * Project ID to filter for. Only subnets belonging to this Project will be returned.
   */
  projectId?: string | null
  /**
   * Subnet IDs to filter for. Only subnets matching the specified IDs will be returned.
   */
  subnetIds?: string[] | null
  /**
   * VPC ID to filter for. Only subnets belonging to this VPC will be returned.
   */
  vpcId?: string | null
}


export interface ListSubnetsResponse {
  subnets: Subnet[]
  totalCount: number
}


export type ListVPCConnectorsRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * Sort order of the returned VPC connectors.
   */
  orderBy?: ListVPCConnectorsRequestOrderBy | null
  /**
   * Page number to return, from the paginated results.
   */
  page?: number | null
  /**
   * Maximum number of VPC connectors to return per page.
   */
  pageSize?: number | null
  /**
   * Name to filter for. Only connectors with names containing this string will be returned.
   */
  name?: string | null
  /**
   * Tags to filter for. Only connectors with one or more matching tags will be returned.
   */
  tags?: string[] | null
  /**
   * Organization ID to filter for. Only connectors belonging to this Organization will be returned.
   */
  organizationId?: string | null
  /**
   * Project ID to filter for. Only connectors belonging to this Project will be returned.
   */
  projectId?: string | null
  /**
   * VPC ID to filter for. Only connectors belonging to this VPC will be returned.
   */
  vpcId?: string | null
  /**
   * Target VPC ID to filter for. Only connectors belonging to this target VPC will be returned.
   */
  targetVpcId?: string | null
  /**
   * Status of the VPC connector.
   */
  status?: VPCConnectorStatus | null
}


export interface ListVPCConnectorsResponse {
  vpcConnectors: VPCConnector[]
  totalCount: number
}


export type ListVPCsRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * Sort order of the returned VPCs.
   */
  orderBy?: ListVPCsRequestOrderBy | null
  /**
   * Page number to return, from the paginated results.
   */
  page?: number | null
  /**
   * Maximum number of VPCs to return per page.
   */
  pageSize?: number | null
  /**
   * Name to filter for. Only VPCs with names containing this string will be returned.
   */
  name?: string | null
  /**
   * Tags to filter for. Only VPCs with one or more matching tags will be returned.
   */
  tags?: string[] | null
  /**
   * Organization ID to filter for. Only VPCs belonging to this Organization will be returned.
   */
  organizationId?: string | null
  /**
   * Project ID to filter for. Only VPCs belonging to this Project will be returned.
   */
  projectId?: string | null
  /**
   * Defines whether to filter only for VPCs which are the default one for their Project.
   */
  isDefault?: boolean | null
  /**
   * Defines whether to filter only for VPCs which route traffic between their Private Networks.
   */
  routingEnabled?: boolean | null
  /**
   * Defines whether to filter only for VPCs with Object Storage private access enabled.
   */
  objectStoragePrivateAccessEnabled?: boolean | null
}


export interface ListVPCsResponse {
  vpcs: VPC[]
  totalCount: number
}


export type SetAclRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * ID of the Network ACL's VPC.
   */
  vpcId: string
  /**
   * List of Network ACL rules.
   */
  rules: AclRule[]
  /**
   * Defines whether this set of ACL rules is for IPv6 (false = IPv4). Each Network ACL can have rules for only one IP type.
   */
  isIpv6: boolean
  /**
   * Action to take for packets which do not match any rules.
   */
  defaultPolicy: Action
}


export interface SetAclResponse {
  rules: AclRule[]
  defaultPolicy: Action
}


export type SetPrivateNetworksObjectStoragePrivateAccessRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * ID of the VPC containing the Object Storage private access.
   */
  vpcId: string
  /**
   * IDs of the Private Networks to associate with the Object Storage private access.
   */
  privateNetworkIds: string[]
}


export interface SetPrivateNetworksObjectStoragePrivateAccessResponse {
  /**
   * ID of the VPC containing the Object Storage private access.
   */
  vpcId: string
  /**
   * IDs of the Private Networks associated with the Object Storage private access.
   */
  privateNetworkIds: string[]
}


export type UpdateIngressRuleRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * ID of the ingress rule to update.
   */
  ruleId: string
  /**
   * Source network to match ingress traffic on. Can be IPv4 or IPv6.
   */
  source?: string | null
  /**
   * IP of the local resource to redirect ingress traffic to. IP version must be consistent with the source network.
   */
  nexthopResourceIp?: string | null
  /**
   * ID of the Private Network the destination resource is in.
   */
  nexthopPrivateNetworkId?: string | null
  /**
   * Description to set for this ingress rule.
   */
  description?: string | null
  /**
   * Tags to set for this ingress rule.
   */
  tags?: string[] | null
}


export type UpdatePrivateNetworkRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * Private Network ID.
   */
  privateNetworkId: string
  /**
   * Name for the Private Network.
   */
  name?: string | null
  /**
   * Tags for the Private Network.
   */
  tags?: string[] | null
  /**
   * Defines whether default v4 and v6 routes are propagated for this Private Network.
   */
  defaultRoutePropagationEnabled?: boolean | null
}


export type UpdateRouteRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * Route ID.
   */
  routeId: string
  /**
   * Route description.
   */
  description?: string | null
  /**
   * Tags of the Route.
   */
  tags?: string[] | null
  /**
   * Destination of the Route.
   */
  destination?: string | null
  /**
   * ID of the nexthop resource.
   */
  nexthopResourceId?: string | null
  /**
   * ID of the nexthop private network.
   */
  nexthopPrivateNetworkId?: string | null
  /**
   * ID of the nexthop VPC connector.
   */
  nexthopVpcConnectorId?: string | null
}


export type UpdateVPCConnectorRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * VPC connector ID.
   */
  vpcConnectorId: string
  /**
   * Name for the VPC connector.
   */
  name?: string | null
  /**
   * Tags for the VPC connector.
   */
  tags?: string[] | null
}


export type UpdateVPCRequest = {
  /**
   * Region to target. If none is passed will use default region from the config.
   */
  region?: ScwRegion | null
  /**
   * VPC ID.
   */
  vpcId: string
  /**
   * Name for the VPC.
   */
  name?: string | null
  /**
   * Tags for the VPC.
   */
  tags?: string[] | null
}


