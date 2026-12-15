# Arsitektur Efek Visual (3 Inspirasi Repo + 6 Efek Terpilih)

1. **`ShaderGradientCanvas` (Inspirasi `shadergradient` + `@react-three/fiber`):** Custom GLSL vertex + fragment shader gelombang tenang, berhenti saat di luar viewport (`IntersectionObserver`), fallback SVG halus saat WebGL tidak aktif.
2. **`LiquidGlassNav` (Inspirasi `liquid-glass-js`):** Filter SVG `<feTurbulence>` + `<feDisplacementMap>` dengan garis tepi specular tipis pada bilah navigasi mengambang.
3. **`ExplodedArchitecture3D` (Inspirasi `react-three-fiber` + Efek `Exploded View`):** 4 lempeng lapisan arsitektur 3D interaktif yang mekar saat slider `0..100%` digeser atau lapisan diklik, dengan fallback 2.5D isometrik.
4. **`SplitFlapHeadline` (Efek `Split-Flap Headline`):** Papan mekanis sektor usaha yang berganti teratur dan bisa diklik manual.
5. **`BeforeAfterComparison` (Efek `Before/After Hero`):** Slider geser interaktif membandingkan biaya & alur lama vs AlurSuite.
6. **`MagneticButton` (`Magnetic Type`), `SpotlightCard` (`Spotlight Reveal`) & `LiquidDistortionPreview` (`Liquid Distortion`):** Interaksi taktil halus yang menghormati `prefers-reduced-motion`.
