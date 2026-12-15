import { useState } from "react";
import { Check, X } from "lucide-react";

export function BeforeAfterComparison() {
  const [split, setSplit] = useState(52);

  return (
    <div className="rounded-2xl border border-border bg-surface p-5 card-elevated">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3">
        <div>
          <p className="mono-label text-primary-accent">
            Before / After Operasional
          </p>
          <h2 className="text-base font-bold text-text-main">
            Bandingkan cara lama dengan sistem sekali bayar
          </h2>
        </div>
        <span className="font-mono text-xs font-semibold text-muted tabular-nums">
          Posisi Banding: {split}%
        </span>
      </div>

      <div className="relative mt-4 overflow-hidden rounded-xl border border-border bg-bg">
        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* BEFORE */}
          <div
            className="border-b border-border bg-danger-soft/35 p-4 md:border-b-0 md:border-r"
            style={{ opacity: split > 15 ? 1 : 0.45 }}
          >
            <div className="flex items-center justify-between">
              <span className="rounded-md bg-danger-soft px-2.5 py-1 font-mono text-[11px] font-bold text-danger-text">
                SEBELUM (CARA LAMA)
              </span>
              <span className="font-mono text-xs font-bold text-danger-text tabular-nums">
                Rp 3.000.000+ / thn
              </span>
            </div>
            <ul className="mt-3 space-y-2 text-xs leading-relaxed text-text-sub">
              <li className="flex items-start gap-2">
                <X className="mt-0.5 h-4 w-4 shrink-0 text-danger" />
                <span>
                  Langganan aplikasi SaaS Rp 150rb - Rp 350rb per bulan yang
                  tidak pernah berhenti.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <X className="mt-0.5 h-4 w-4 shrink-0 text-danger" />
                <span>
                  Catatan buku &amp; Excel di HP sering selisih stok, nota
                  hilang, dan rumus terhapus staf.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <X className="mt-0.5 h-4 w-4 shrink-0 text-danger" />
                <span>
                  Banyak menu akuntansi rumit yang membuat admin baru bingung
                  setiap hari.
                </span>
              </li>
            </ul>
          </div>

          {/* AFTER */}
          <div
            className="bg-success-soft/35 p-4"
            style={{ opacity: split < 85 ? 1 : 0.45 }}
          >
            <div className="flex items-center justify-between">
              <span className="rounded-md bg-success-soft px-2.5 py-1 font-mono text-[11px] font-bold text-success-text">
                SESUDAH (NUSYS MART)
              </span>
              <span className="font-mono text-xs font-bold text-success-text tabular-nums">
                Mulai Rp 49.000 Sekali Bayar
              </span>
            </div>
            <ul className="mt-3 space-y-2 text-xs leading-relaxed text-text-sub">
              <li className="flex items-start gap-2">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-success" />
                <span>
                  Bayar sekali di awal, biaya server Rp 0/bulan (Mode Lokal atau
                  Cloudflare + Supabase Free).
                </span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-success" />
                <span>
                  Anti stok minus, anti jadwal bentrok, cetak PDF/Excel, dan
                  kirim pengingat WhatsApp 1 klik.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-success" />
                <span>
                  Tombol Panduan Halaman Ini berbahasa sehari-hari tertanam di
                  setiap layar aplikasi.
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Visual Split Indicator Bar */}
        <div className="border-t border-border bg-surface px-4 py-3">
          <label htmlFor="before-after-range" className="sr-only">
            Geser pembanding Sebelum dan Sesudah
          </label>
          <input
            id="before-after-range"
            type="range"
            min={0}
            max={100}
            value={split}
            onChange={(e) => setSplit(Number(e.target.value))}
            className="w-full accent-primary"
          />
          <div className="mt-1 flex justify-between font-mono text-[11px] text-muted">
            <span>Fokus Cara Lama</span>
            <span>Seimbang</span>
            <span>Fokus Nusys Mart</span>
          </div>
        </div>
      </div>
    </div>
  );
}
