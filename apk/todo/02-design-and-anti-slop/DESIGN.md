# Design System: AlurSuite (Dual Mode - WCAG AA >= 5.70:1)

## Mode Terang (Default - Warm Architect Paper & Vermilion Signal)
- `--bg`: `#F6F5F1` (`246 245 241`)
- `--surface`: `#FFFFFF` (`255 255 255`)
- `--surface-2`: `#EEECE5` (`238 236 229`)
- `--border`: `#D6D3CA` (`214 211 202`)
- `--text`: `#111318` (`17 19 24`) - kontras 17.03:1
- `--text-secondary`: `#2E323B` (`46 50 59`) - kontras 12.84:1
- `--muted`: `#4F5561` (`79 85 97`) - kontras 7.49:1
- `--primary`: `#B4340C` (`180 52 12`) - teks putih 6.11:1

## Mode Gelap (Obsidian Control Room)
- `--bg`: `#0A0C10` (`10 12 16`)
- `--surface`: `#12151C` (`18 21 28`)
- `--surface-2`: `#1C202A` (`28 32 42`)
- `--border`: `#2E3442` (`46 52 66`)
- `--text`: `#F4F4F6` (`244 244 246`) - kontras 17.82:1
- `--primary-accent`: `#FB923C` (`251 146 60`) - kontras 8.07:1

## Aturan Ketat
- 0 literal hex 6-digit (`#XXXXXX`) di seluruh `src/**/*.tsx` (kecuali `ThemeProvider.tsx` dan `__tests__`).
- Semua angka harga dan persentase memakai `tabular-nums`.
- Semua tombol interaktif memenuhi tap target minimal `44x44px`.
