# QA, Performance & Anti-Slop Gate: AlurSuite

| Gerbang | Pemeriksaan | Target |
|---|---|---|
| TypeScript | `npm run typecheck` | Exit `0` |
| Unit & Component Tests | `npm run test` (Vitest) | `5/5` file lulus |
| Production Build | `npm run build` | Exit `0` |
| PWA & Deploy `dist/` | 8 file wajib lengkap | `DIST_MISSING_COUNT = 0` |
| Keamanan | `service_role` di `src/` | `0` |
| Anti-Slop Warna | `#[0-9A-Fa-f]{6}` di `src/**/*.tsx` (selain `ThemeProvider` & `__tests__`) | `0` |
| Anti-Slop Copy | Em-dash (`—`) di `src/` | `0` |
| Logo SVG | `svg_audit.py public/logo.svg` | `100/100` |
