import { useState } from "react";
import { Calculator, Check } from "lucide-react";
import { TIER_META } from "../data/productsCatalog";
import { formatRupiah } from "../lib/orderEngine";
import type { TierKey } from "../types/store";

export function SavingsCalculatorSection() {
  const [monthlySaasCost, setMonthlySaasCost] = useState(250000);
  const [appCount, setAppCount] = useState(2);

  const threeYearSaas = monthlySaasCost * 36 * appCount;
  const nusysMartOnce = 99000 * appCount;
  const totalSaved = Math.max(0, threeYearSaas - nusysMartOnce);

  return (
    <section
      id="hemat-biaya"
      className="border-y border-border bg-surface-2/40 py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="mono-label text-primary-accent">
              Kalkulator Penghematan 3 Tahun
            </p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-text-main sm:text-3xl">
              Lihat Berapa Juta yang Kamu Hemat Tanpa Langganan Bulanan
            </h2>
            <p className="mt-2 text-sm text-text-sub">
              Geser perkiraan biaya aplikasi bulanan yang biasa dibayar UMKM
              untuk membandingkan total pengeluaran selama 3 tahun (36 bulan).
            </p>

            <div className="mt-5 space-y-4 rounded-2xl border border-border bg-surface p-5 card-elevated">
              <div>
                <div className="flex justify-between text-xs font-semibold text-text-main">
                  <span>Biaya SaaS Bulanan per Aplikasi</span>
                  <span className="font-mono text-primary-accent tabular-nums">
                    {formatRupiah(monthlySaasCost)} / bln
                  </span>
                </div>
                <input
                  aria-label="Biaya SaaS bulanan per aplikasi"
                  type="range"
                  min={100000}
                  max={500000}
                  step={25000}
                  value={monthlySaasCost}
                  onChange={(e) => setMonthlySaasCost(Number(e.target.value))}
                  className="mt-2 w-full accent-primary"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-semibold text-text-main">
                  <span>Jumlah Aplikasi Dipakai</span>
                  <span className="font-mono text-primary-accent tabular-nums">
                    {appCount} Aplikasi
                  </span>
                </div>
                <input
                  aria-label="Jumlah aplikasi dipakai"
                  type="range"
                  min={1}
                  max={7}
                  step={1}
                  value={appCount}
                  onChange={(e) => setAppCount(Number(e.target.value))}
                  className="mt-2 w-full accent-primary"
                />
              </div>

              <div className="rounded-xl border border-border bg-bg p-4">
                <div className="flex items-center justify-between text-xs text-text-sub">
                  <span>Total 3 Tahun Aplikasi Langganan</span>
                  <span className="font-mono font-bold text-danger-text line-through tabular-nums">
                    {formatRupiah(threeYearSaas)}
                  </span>
                </div>
                <div className="mt-1.5 flex items-center justify-between text-xs text-text-sub">
                  <span>Nusys Mart, Paket Standar (Sekali Bayar)</span>
                  <span className="font-mono font-bold text-text-main tabular-nums">
                    {formatRupiah(nusysMartOnce)}
                  </span>
                </div>
                <div className="mt-3 flex items-center justify-between border-t border-border pt-3">
                  <span className="flex items-center gap-1.5 text-xs font-bold text-success-text">
                    <Calculator className="h-4 w-4" />
                    Penghematan Bersih 3 Tahun
                  </span>
                  <span className="font-mono text-lg font-extrabold text-success-text tabular-nums">
                    {formatRupiah(totalSaved)}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:col-span-7">
            {(["hemat", "standar", "lengkap"] as TierKey[]).map((key) => {
              const meta = TIER_META[key];
              const highlighted = key === "standar";
              return (
                <div
                  key={key}
                  className={`flex flex-col rounded-2xl border p-5 ${
                    highlighted
                      ? "border-primary bg-surface shadow-md"
                      : "border-border bg-surface/90 card-elevated"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <h3 className="text-base font-bold text-text-main">
                      {meta.label}
                    </h3>
                    {highlighted && (
                      <span className="rounded-md bg-primary-soft px-2 py-0.5 font-mono text-[10px] font-bold text-primary-text">
                        TERLARIS
                      </span>
                    )}
                  </div>
                  <p className="mt-1.5 text-xs text-muted">{meta.shortNote}</p>
                  <ul className="mt-4 flex-1 space-y-2 text-xs text-text-sub">
                    {meta.included.map((line, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-success" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                  <a
                    href="#pesan-online"
                    className={`mt-5 inline-flex min-h-[42px] items-center justify-center rounded-xl px-3 py-2 text-xs font-bold ${
                      highlighted
                        ? "bg-primary text-white hover:bg-primary-hover"
                        : "border border-border bg-bg text-text-main hover:bg-surface-2"
                    }`}
                  >
                    Pilih di Form Pesanan
                  </a>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
