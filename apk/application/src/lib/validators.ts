import { z } from 'zod'

export const checkoutFormSchema = z.object({
  customerName: z.string().trim().min(2, 'Masukkan nama lengkap minimal 2 karakter'),
  businessName: z.string().trim().min(2, 'Masukkan nama usaha atau toko minimal 2 karakter'),
  customerPhone: z
    .string()
    .trim()
    .min(9, 'Masukkan nomor WhatsApp aktif minimal 9 digit')
    .regex(/^[0-9+\-\s()]+$/, 'Nomor WhatsApp hanya boleh berisi angka'),
  customerEmail: z.string().trim().email('Masukkan alamat email aktif untuk pengiriman paket file'),
  paymentMethod: z.enum(['qris', 'transfer_bank']),
  notes: z.string().trim().max(300, 'Catatan maksimal 300 karakter').default(''),
})
