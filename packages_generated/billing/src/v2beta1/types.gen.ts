// This file was automatically generated. DO NOT EDIT.
// If you have any remark or suggestion do not hesitate to open an issue.
import type { Decimal, Money, ServiceInfo, Region as ScwRegion, ScwFile, TimeSeries, Zone as ScwZone} from '@scaleway/sdk-client'


export type DiscountDiscountMode =
  | 'unknown_discount_mode'
  | 'discount_mode_rate'
  | 'discount_mode_value'
  | 'discount_mode_splittable'

export type DiscountFilterType =
  | 'unknown_type'
  | 'category_name'
  | 'product_name'
  | 'product_range'
  | 'resource_name'
  | 'region'
  | 'zone'

export type DiscountLineOrigin =
  | 'unknown_origin'
  | 'discount'
  | 'contractual_commitment_range'
  | 'savings_plan_activation'
  | 'credit_note_rebate'
  | 'reserved_resource_activation'
  | 'offer_included'

export type DownloadInvoiceRequestFileType =
  | 'pdf'

export type ExportInvoicesRequestFileType =
  | 'csv'

export type ExportInvoicesRequestOrderBy =
  | 'invoice_number_desc'
  | 'invoice_number_asc'
  | 'start_date_desc'
  | 'start_date_asc'
  | 'issued_date_desc'
  | 'issued_date_asc'
  | 'due_date_desc'
  | 'due_date_asc'
  | 'total_untaxed_desc'
  | 'total_untaxed_asc'
  | 'total_taxed_desc'
  | 'total_taxed_asc'
  | 'invoice_type_desc'
  | 'invoice_type_asc'

export type InvoiceType =
  | 'unknown_type'
  | 'periodic'
  | 'purchase'
  | 'credit_note'

export type ListChargesRequestOrderBy =
  | 'start_date_asc'
  | 'start_date_desc'

export type ListConsumptionsRequestOrderBy =
  | 'updated_at_desc'
  | 'updated_at_asc'
  | 'category_name_desc'
  | 'category_name_asc'

export type ListDiscountsRequestOrderBy =
  | 'creation_date_desc'
  | 'creation_date_asc'
  | 'start_date_desc'
  | 'start_date_asc'
  | 'stop_date_desc'
  | 'stop_date_asc'

export type ListInvoicesRequestOrderBy =
  | 'invoice_number_desc'
  | 'invoice_number_asc'
  | 'start_date_desc'
  | 'start_date_asc'
  | 'issued_date_desc'
  | 'issued_date_asc'
  | 'due_date_desc'
  | 'due_date_asc'
  | 'total_untaxed_desc'
  | 'total_untaxed_asc'
  | 'total_taxed_desc'
  | 'total_taxed_asc'
  | 'invoice_type_desc'
  | 'invoice_type_asc'

export type ListTaxesRequestOrderBy =
  | 'updated_at_desc'
  | 'updated_at_asc'
  | 'category_name_desc'
  | 'category_name_asc'

export interface DiscountCoupon {
  /**
   * The description of the coupon.
   */
  description?: string | null
}


export interface DiscountFilter {
  /**
   * Type of the filter (category name, product name, product range, resource name, region or zone).
   */
  type: DiscountFilterType
  /**
   * Value of filter.
   */
  value: string
  /**
   * Boolean to describe if filter is an excluding filter.
   */
  exclude: boolean
}


export interface Charge {
  /**
   * ID of the charged organization.
   */
  organizationId: string
  /**
   * Name of the charged organization.
   */
  organizationName: string
  /**
   * ID of the charged project.
   */
  projectId: string
  /**
   * Name of the charged project.
   */
  projectName: string
  /**
   * ID of the SKU the charge is priced with.
   */
  sku: string
  /**
   * ID of the invoice including the charge.
   */
  invoiceId: string
  /**
   * ID of the resource that incurs the charge.
   */
  resourceId: string
  /**
   * Optional display name assigned to the resource that incurs the charge.
   */
  resourceName?: string | null
  /**
   * Price of the charge.
   */
  price?: Money | null
  /**
   * Start date of the charge.
   */
  startDate?: Date | null
  /**
   * End date of the charge, included.
   */
  endDate?: Date | null
  /**
   * Date the charge was last updated.
   */
  updatedAt?: Date | null
}


export interface ListConsumptionsResponseConsumption {
  /**
   * Monetary value of the consumption.
   */
  value?: Money | null
  /**
   * The product name. For example, "VPC Public Gateway S", "VPC Public Gateway M" for the VPC product.
   */
  productName: string
  /**
   * Identifies the reference based on the category.
   */
  resourceName: string
  /**
   * Unique identifier of the product.
   */
  sku: string
  /**
   * Project ID of the consumption.
   */
  projectId: string
  /**
   * Name of consumption category.
   */
  categoryName: string
  /**
   * Unit of consumed quantity.
   */
  unit: string
  /**
   * Consumed quantity.
   */
  billedQuantity: string
  /**
   * Organization ID of the consumer for this consumption.
   */
  consumerId: string
  /**
   * Project name of the consumpiton.
   */
  projectName: string
  /**
   * Organization name of the consumer for this consumption.
   */
  organizationName: string
}


export interface DiscountLine {
  /**
   * Discount line ID.
   */
  id: string
  /**
   * ID of the invoice line the discount applies to.
   */
  invoiceLineId: string
  /**
   * The origin of the discount line.
   */
  origin: DiscountLineOrigin
  /**
   * The value of the discount.
   */
  value?: Money | null
}


export interface Discount {
  /**
   * The ID of the discount.
   */
  id: string
  /**
   * The creation date of the discount.
   */
  creationDate?: Date | null
  /**
   * The Organization ID of the discount.
   */
  organizationId: string
  /**
   * The description of the discount.
   */
  description: string
  /**
   * The initial value of the discount.
   */
  value: number
  /**
   * The value indicating how much of the discount has been used.
   */
  valueUsed: number
  /**
   * The remaining value of the discount.
   */
  valueRemaining: number
  /**
   * The mode of the discount.
   */
  mode: DiscountDiscountMode
  /**
   * The start date of the discount.
   */
  startDate?: Date | null
  /**
   * The stop date of the discount.
   */
  stopDate?: Date | null
  /**
   * The description of the coupon.
   */
  coupon?: DiscountCoupon | null
  /**
   * List of the discount scopes.
   */
  filters: DiscountFilter[]
}


export interface InvoiceLine {
  /**
   * Invoice line ID.
   */
  id: string
  /**
   * ID of the invoice the line belongs to.
   */
  invoiceId: string
  /**
   * Organization ID of the consumer for this line.
   */
  organizationId: string
  /**
   * Organization name of the consumer for this line.
   */
  organizationName: string
  /**
   * External identifier of the consumer for this line.
   */
  externalIdentifier: string
  /**
   * Project ID of the line.
   */
  projectId: string
  /**
   * Project name of the line.
   */
  projectName: string
  /**
   * Unique identifier of the product.
   */
  sku: string
  /**
   * Name of consumption category.
   */
  categoryName: string
  /**
   * The product name.
   */
  productName: string
  /**
   * Identifies the reference based on the category.
   */
  resourceName: string
  /**
   * Start date of the line.
   */
  startDate?: Date | null
  /**
   * Stop date of the line.
   */
  stopDate?: Date | null
  /**
   * Unit price of the reference.
   */
  unitPrice?: Money | null
  /**
   * Untaxed value of the line.
   */
  untaxedValue?: Money | null
  /**
   * Unit of consumed quantity.
   */
  unit: string
  /**
   * Quantity per unit.
   */
  unitQuantity: string
  /**
   * Billed quantity.
   */
  billedQuantity: string
  /**
   * Number of unique resources billed on this line.
   */
  resourceCount: number
}


export interface Invoice {
  /**
   * Invoice ID.
   */
  id: string
  organizationId: string
  organizationName: string
  /**
   * Start date of the billing period.
   */
  startDate?: Date | null
  stopDate?: Date | null
  /**
   * The billing period of the invoice in the YYYY-MM format.
   */
  billingPeriod?: Date | null
  /**
   * Date when the invoice was sent to the customer.
   */
  issuedDate?: Date | null
  /**
   * Payment time limit, set according to the Organization's payment conditions.
   */
  dueDate?: Date | null
  /**
   * Total amount, untaxed.
   */
  totalUntaxed?: Money | null
  /**
   * Total amount, taxed.
   */
  totalTaxed?: Money | null
  /**
   * The total tax amount of the invoice.
   */
  totalTax?: Money | null
  /**
   * The total discount amount of the invoice.
   */
  totalDiscount?: Money | null
  /**
   * The total amount of the invoice before applying the discount.
   */
  totalUndiscount?: Money | null
  /**
   * Type of invoice, either periodic or purchase.
   */
  type: InvoiceType
  /**
   * The state of the Invoice.
   */
  state: string
  /**
   * Invoice number.
   */
  number: number
  /**
   * The name of the seller (Scaleway).
   */
  sellerName: string
}


export interface ListTaxesResponseTax {
  /**
   * Description of the tax applied.
   */
  description: string
  /**
   * The three-letter currency code.
   */
  currency: string
  /**
   * Applied tax rate (0.2 means a VAT of 20%).
   */
  rate?: number | null
  /**
   * The total tax value of the consumption.
   */
  totalTaxValue?: number | null
}


export type DownloadInvoiceRequest = {
  /**
   * Invoice ID.
   */
  invoiceId: string
  /**
   * File type. PDF by default.
   */
  fileType?: DownloadInvoiceRequestFileType | null
}


export type ExportInvoicesRequest = {
  /**
   * Organization ID. If specified, only invoices from this Organization will be returned.
   */
  organizationId?: string | null
  /**
   * Return only invoice with start date greater than billing_period_start.
   */
  billingPeriodStartAfter?: Date | null
  /**
   * Return only invoice with start date less than billing_period_start.
   */
  billingPeriodStartBefore?: Date | null
  /**
   * Invoice type. It can either be `periodic`, `purchase` or `credit_note`.
   */
  invoiceType?: InvoiceType | null
  /**
   * Page number.
   */
  page?: number | null
  /**
   * Positive integer lower or equal to 100 to select the number of items to return.
   */
  pageSize?: number | null
  /**
   * How invoices are ordered in the response.
   */
  orderBy?: ExportInvoicesRequestOrderBy | null
  /**
   * File format for exporting the invoice list.
   */
  fileType?: ExportInvoicesRequestFileType | null
}


export type FinOpsApiListChargesRequest = {
  /**
   * Sort order of charges in the response.
   */
  orderBy?: ListChargesRequestOrderBy | null
  /**
   * Token returned by previous call to list next paginated charges, omitted for first page.
   */
  pageToken?: string | null
  /**
   * Number of charges to return per page.
   */
  pageSize?: number | null
  /**
   * Minimum start date of charges to filter for, defaults to the start of the billing period.
   */
  startDateAfter?: Date | null
  /**
   * Maximum end date of charges to filter for, defaults to the end of the billing period.
   */
  endDateBefore?: Date | null
  /**
   * Invoice IDs to filter for, only charges from these invoices will be returned.
   */
  invoiceIds?: string[] | null
  /**
   * Organization ID to filter for, only charges for this organization will be returned.
   */
  organizationId?: string | null
  /**
   * Project IDs to filter for, only charges for these projects will be returned.
   */
  projectIds?: string[] | null
  /**
   * Resource IDs to filter for, only charges for these resources will be returned.
   */
  resourceIds?: string[] | null
  /**
   * Resource display names to filter for, only charges for these resources will be returned.
   */
  resourceNames?: string[] | null
  /**
   * SKU IDs to filter for, only charges for these SKUs will be returned.
   */
  skus?: string[] | null
  /**
   * Clamp charges to the requested time range.
   */
  clampToTimeRange?: boolean | null
}


export type GetInvoiceRequest = {
  /**
   * Invoice ID.
   */
  invoiceId: string
}


export interface ListChargesResponse {
  /**
   * Paginated matching charges.
   */
  charges: Charge[]
  /**
   * Page token to use with following call to keep listing charges if there are more.
   */
  nextPageToken?: string | null
}


export type ListConsumptionsRequest = {
  /**
   * Order consumptions list in the response by their update date.
   */
  orderBy?: ListConsumptionsRequestOrderBy | null
  /**
   * Positive integer to choose the page to return.
   */
  page?: number | null
  /**
   * Positive integer lower or equal to 100 to select the number of items to return.
   */
  pageSize?: number | null
  /**
   * Filter by Organization ID.
   *
   * One-of ('projectIdentifier'): at most one of 'organizationId', 'projectId' could be set.
   */
  organizationId?: string | null
  /**
   * Filter by Project ID.
   *
   * One-of ('projectIdentifier'): at most one of 'organizationId', 'projectId' could be set.
   */
  projectId?: string | null
  /**
   * Filter by name of a Category as they are shown in the invoice (Compute, Network, Observability).
   */
  categoryName?: string | null
  /**
   * Filter by the billing period in the YYYY-MM format. If it is empty the current billing period will be used as default.
   */
  billingPeriod?: string | null
}


export interface ListConsumptionsResponse {
  /**
   * Detailed consumption list.
   */
  consumptions: ListConsumptionsResponseConsumption[]
  /**
   * Total number of returned items.
   */
  totalCount: number
  /**
   * Sum of all discounts, displayed only when no category or project ID filter is applied.
   */
  totalDiscountUntaxedValue: number
  /**
   * Last consumption update date.
   */
  updatedAt?: Date | null
}


export type ListDiscountLinesRequest = {
  /**
   * Invoice ID.
   */
  invoiceId: string
  /**
   * Positive integer to choose the page to return.
   */
  page?: number | null
  /**
   * Positive integer lower or equal to 1000 to select the number of items to return.
   */
  pageSize?: number | null
}


export interface ListDiscountLinesResponse {
  /**
   * Total number of discount lines.
   */
  totalCount: number
  /**
   * Paginated returned discount lines.
   */
  discountLines: DiscountLine[]
}


export type ListDiscountsRequest = {
  /**
   * Order discounts in the response by their description.
   */
  orderBy?: ListDiscountsRequestOrderBy | null
  /**
   * Positive integer to choose the page to return.
   */
  page?: number | null
  /**
   * Positive integer lower or equal to 100 to select the number of items to return.
   */
  pageSize?: number | null
  /**
   * ID of the organization.
   */
  organizationId?: string | null
}


export interface ListDiscountsResponse {
  /**
   * Total number of discounts.
   */
  totalCount: number
  /**
   * Paginated returned discounts.
   */
  discounts: Discount[]
}


export type ListInvoiceLinesRequest = {
  /**
   * Invoice ID.
   */
  invoiceId: string
  /**
   * Positive integer to choose the page to return.
   */
  page?: number | null
  /**
   * Positive integer lower or equal to 1000 to select the number of items to return.
   */
  pageSize?: number | null
}


export interface ListInvoiceLinesResponse {
  /**
   * Total number of invoice lines.
   */
  totalCount: number
  /**
   * Paginated returned invoice lines.
   */
  invoiceLines: InvoiceLine[]
}


export type ListInvoicesRequest = {
  /**
   * Organization ID. If specified, only invoices from this Organization will be returned.
   */
  organizationId?: string | null
  /**
   * Return only invoice with start date greater than the first day of the month of billing_period_start.
   */
  billingPeriodStartAfter?: Date | null
  /**
   * Return only invoice with start date less than the last day of the month of billing_period_start.
   */
  billingPeriodStartBefore?: Date | null
  /**
   * Invoice type. It can either be `periodic`, `purchase` or `credit_note`.
   */
  invoiceType?: InvoiceType | null
  /**
   * Page number.
   */
  page?: number | null
  /**
   * Positive integer lower or equal to 100 to select the number of items to return.
   */
  pageSize?: number | null
  /**
   * How invoices are ordered in the response.
   */
  orderBy?: ListInvoicesRequestOrderBy | null
}


export interface ListInvoicesResponse {
  /**
   * Total number of invoices.
   */
  totalCount: number
  /**
   * Paginated returned invoices.
   */
  invoices: Invoice[]
}


export type ListTaxesRequest = {
  /**
   * Order consumed taxes list in the response by their update date.
   */
  orderBy?: ListTaxesRequestOrderBy | null
  /**
   * Page number.
   */
  page?: number | null
  /**
   * Positive integer lower or equal to 100 to select the number of items to return.
   */
  pageSize?: number | null
  /**
   * Filter by Organization ID.
   */
  organizationId?: string | null
  /**
   * Filter by the billing period in the YYYY-MM format. If it is empty the current billing period will be used as default.
   */
  billingPeriod?: string | null
}


export interface ListTaxesResponse {
  /**
   * Detailed consumption tax.
   */
  taxes: ListTaxesResponseTax[]
  /**
   * Total number of returned items.
   */
  totalCount: number
  /**
   * Last consumption update date.
   */
  updatedAt?: Date | null
}


export type RedeemCouponRequest = {
  /**
   * The Organization ID of the discount.
   */
  organizationId?: string | null
  /**
   * The code of the coupon to redeem.
   */
  code: string
}


