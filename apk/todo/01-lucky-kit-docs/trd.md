# AlurSuite: TRD - Technical Requirements Document (`Lucky-Kit`)

- **Core Stack:** React 18.3 + TypeScript 5.7 + Vite 6.1 + Tailwind CSS 3.4 + Lucide Icons + Zod 3.24.
- **3D & Shader Engine:** `three@^0.170.0` + `@react-three/fiber@^8.17.10` (versi khusus React 18) dalam chunk terpisah (`manualChunks: { three: ['three', '@react-three/fiber'] }`) + deteksi `canUseWebGL()` & `prefersReducedMotion()` agar aman di JSDOM dan HP spesifikasi rendah.
- **Liquid Glass & Distortion:** SVG `<feTurbulence>` + `<feDisplacementMap>` tanpa dependency berat.
- **PWA & Deploy:** `manifest.webmanifest`, `sw.js`, `_redirects`, `_headers`, siap deploy Rp 0/bulan di Cloudflare Pages.
