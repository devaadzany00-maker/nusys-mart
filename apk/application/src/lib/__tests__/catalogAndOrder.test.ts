import { describe, expect, it } from 'vitest'
import {
  PRODUCTS_CATALOG,
  STORE_PHONE_DISPLAY,
  STORE_PHONE_WA,
} from '../../data/productsCatalog'
import {
  buildStoreOrderWhatsAppUrl,
  calculateCartTotals,
  formatRupiah,
  generateOrderCode,
} from '../orderEngine'
import { checkoutFormSchema } from '../validators'

describe('Katalog 7 Produk & Engine Pemesanan WhatsApp AlurSuite', () => {
  it('memuat tepat 7 produk aplikasi UMKM nyata dengan 3 paket harga dan ikon SVG', () => {
    expect(PRODUCTS_CATALOG.length).toBe(7)
    const ids = PRODUCTS_CATALOG.map((p) => p.id)
    expect(ids).toEqual([
      'alurscm',
      'alurhr',
      'alurapotek',
      'alurlaundry',
      'alurbooking',
      'alurkost',
      'alurstok',
    ])
    for (const p of PRODUCTS_CATALOG) {
      expect(p.prices.hemat).toBeGreaterThanOrEqual(49000)
      expect(p.prices.standar).toBeGreaterThan(p.prices.hemat)
      expect(p.prices.lengkap).toBeGreaterThan(p.prices.standar)
      expect(p.icon.shapes.length).toBeGreaterThan(0)
    }
  })

  it('menghitung diskon bundling otomatis 15% untuk 3-6 produk dan 25% untuk semua 7 produk', () => {
    const single = calculateCartTotals([{ productId: 'alurstok', tier: 'standar' }], [])
    expect(single.bundleDiscountRate).toBe(0)
    expect(single.grandTotal).toBe(99000)

    const triple = calculateCartTotals(
      [
        { productId: 'alurstok', tier: 'standar' },
        { productId: 'alurkost', tier: 'standar' },
        { productId: 'alurlaundry', tier: 'standar' },
      ],
      ['deploy_live'],
    )
    expect(triple.bundleDiscountRate).toBe(0.15)
    expect(triple.itemsSubtotal).toBe(297000)
    expect(triple.addonsSubtotal).toBe(50000)
    expect(triple.grandTotal).toBe(297000 - Math.round(297000 * 0.15) + 50000)

    const full7 = calculateCartTotals(
      PRODUCTS_CATALOG.map((p) => ({ productId: p.id, tier: 'standar' as const })),
      [],
    )
    expect(full7.bundleDiscountRate).toBe(0.25)
    expect(full7.bundleDiscountAmount).toBe(Math.round(full7.itemsSubtotal * 0.25))
  })

  it('memvalidasi form checkout dengan Zod dan menghasilkan URL WhatsApp tepat ke +62 881-0123-69234', () => {
    expect(STORE_PHONE_DISPLAY).toBe('+62 881-0123-69234')
    expect(STORE_PHONE_WA).toBe('62881012369234')

    const bad = checkoutFormSchema.safeParse({
      customerName: 'A',
      businessName: 'B',
      customerPhone: 'abc',
      customerEmail: 'bukan-email',
      paymentMethod: 'qris',
    })
    expect(bad.success).toBe(false)

    const valid = checkoutFormSchema.parse({
      customerName: 'Hendra Wijaya',
      businessName: 'Apotek Sehat',
      customerPhone: '081234567890',
      customerEmail: 'hendra@apoteksehat.id',
      paymentMethod: 'qris',
      notes: 'Minta panduan pasang',
    })

    const code = generateOrderCode(new Date('2026-12-13T10:00:00Z'))
    expect(code).toMatch(/^ORD-20261213-\d{4}$/)

    const built = buildStoreOrderWhatsAppUrl(
      code,
      valid,
      [{ productId: 'alurapotek', tier: 'standar' }],
      ['deploy_live'],
    )
    expect(built.url.startsWith('https://wa.me/62881012369234?text=')).toBe(true)
    const decoded = decodeURIComponent(built.url)
    expect(decoded).toContain(code)
    expect(decoded).toContain('AlurApotek')
    expect(decoded).toContain('Hendra Wijaya')
    expect(formatRupiah(built.totals.grandTotal)).toContain('149.000')
  })
})
