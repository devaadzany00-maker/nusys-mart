export type ProductId =
  | 'alurscm'
  | 'alurhr'
  | 'alurapotek'
  | 'alurlaundry'
  | 'alurbooking'
  | 'alurkost'
  | 'alurstok'

export type ProductCategory = 'ritel_stok' | 'jasa_reservasi' | 'tim_properti'

export type TierKey = 'hemat' | 'standar' | 'lengkap'

export type AddonKey = 'deploy_live' | 'custom_domain'

export interface ProductSvgShape {
  kind: 'path' | 'rect' | 'circle'
  fill: string
  d?: string
  fillRule?: 'evenodd' | 'nonzero'
  x?: number
  y?: number
  width?: number
  height?: number
  rx?: number
  cx?: number
  cy?: number
  r?: number
}

export interface ProductIconSpec {
  viewBox: string
  title: string
  shapes: ProductSvgShape[]
}

export interface ProductPreviewMetric {
  label: string
  value: string
  note: string
}

export interface ProductCatalogItem {
  id: ProductId
  name: string
  sectorLabel: string
  folderSlug: string
  category: ProductCategory
  targetAudience: string
  tagline: string
  description: string
  modulesCount: number
  rolesSummary: string
  highlights: string[]
  prices: Record<TierKey, number>
  accentRgb: string
  icon: ProductIconSpec
  previewTitle: string
  previewMetrics: ProductPreviewMetric[]
  previewActions: string[]
}

export interface AddonItem {
  key: AddonKey
  name: string
  description: string
  price: number
}

export interface CartItem {
  productId: ProductId
  tier: TierKey
}

export interface OrderCheckoutInput {
  customerName: string
  businessName: string
  customerPhone: string
  customerEmail: string
  paymentMethod: 'qris' | 'transfer_bank'
  notes: string
}

export interface CartTotals {
  itemsSubtotal: number
  uniqueProductCount: number
  bundleDiscountRate: number
  bundleDiscountAmount: number
  addonsSubtotal: number
  grandTotal: number
}

export interface SavedOrderRecord {
  orderCode: string
  createdAt: string
  customerName: string
  businessName: string
  itemSummary: string
  grandTotal: number
  waUrl: string
}
