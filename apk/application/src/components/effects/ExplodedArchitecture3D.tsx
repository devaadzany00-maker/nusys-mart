import { Component, useEffect, useRef, useState, type ReactNode } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { Layers } from "lucide-react";
import { EXPLODED_LAYER_COLORS } from "../../data/productsCatalog";
import { canUseWebGL } from "../../lib/webgl";

const ARCHITECTURE_LAYERS = [
  {
    code: "LAPIS 01",
    title: "Layar Web + PWA (HP Android, iPhone & Laptop)",
    detail:
      "Tampilan bersih 2 mode warna (Terang & Gelap) dengan tombol Panduan Halaman Ini bahasa sehari-hari di setiap menu.",
  },
  {
    code: "LAPIS 02",
    title: "Aturan Bisnis & Kunci Anti-Salah Input",
    detail:
      "Mencegah stok minus, menolak jadwal bentrok, mencegah tagihan bulanan ganda, serta melindungi harga modal dari akun staf.",
  },
  {
    code: "LAPIS 03",
    title: "Database Gratis Rp 0/Bulan & Isolasi Data",
    detail:
      "Langsung jalan offline di perangkat sendiri (Mode Lokal) atau online multi-HP gratis via Cloudflare Pages dan Supabase Free.",
  },
  {
    code: "LAPIS 04",
    title: "Cetak PDF, Ekspor Excel & WhatsApp 1-Klik",
    detail:
      "Cetak nota, kuitansi, slip packing, slip gaji PDF, ekspor Excel 3 lembar, dan kirim pesan pengingat ke WhatsApp gratis.",
  },
];

function ExplodedSlabs({
  explodeRatio,
  activeIndex,
  onSelect,
}: {
  explodeRatio: number;
  activeIndex: number;
  onSelect: (idx: number) => void;
}) {
  const groupRef = useRef<THREE.Group | null>(null);

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y += delta * 0.22;
  });

  return (
    <group ref={groupRef} rotation={[0.48, -0.55, 0]}>
      {ARCHITECTURE_LAYERS.map((layer, idx) => {
        const centerOffset = 1.5 - idx;
        const yPos = centerOffset * (0.28 + explodeRatio * 0.58);
        const isActive = idx === activeIndex;
        const scale = isActive ? 1.07 : 1;

        return (
          <mesh
            key={layer.code}
            position={[0, yPos, 0]}
            scale={[scale, 1, scale]}
            onClick={() => onSelect(idx)}
          >
            <boxGeometry args={[2.5, 0.16, 1.65]} />
            <meshStandardMaterial
              color={EXPLODED_LAYER_COLORS[idx]}
              roughness={0.35}
              metalness={0.18}
              emissive={isActive ? EXPLODED_LAYER_COLORS[idx] : "black"}
              emissiveIntensity={isActive ? 0.24 : 0}
            />
          </mesh>
        );
      })}
    </group>
  );
}

class SceneBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    if (this.state.failed) return this.props.fallback;
    return this.props.children;
  }
}

export function ExplodedArchitecture3D() {
  const [explode, setExplode] = useState(72);
  const [activeLayer, setActiveLayer] = useState(0);
  const [webglReady, setWebglReady] = useState(false);

  useEffect(() => {
    setWebglReady(canUseWebGL());
  }, []);

  const ratio = explode / 100;

  const isometricFallback = (
    <div className="flex h-full flex-col items-center justify-center p-6">
      <div className="relative flex w-full max-w-xs flex-col items-center">
        {ARCHITECTURE_LAYERS.map((layer, idx) => {
          const isActive = idx === activeLayer;
          return (
            <button
              key={layer.code}
              type="button"
              onClick={() => setActiveLayer(idx)}
              style={{
                marginTop: idx === 0 ? 0 : `${Math.round(4 + ratio * 18)}px`,
                transform: `perspective(600px) rotateX(22deg) scale(${isActive ? 1.03 : 0.98})`,
              }}
              className={`w-full rounded-xl border px-4 py-3 text-left transition-all ${
                isActive
                  ? "border-primary bg-primary text-white shadow-md"
                  : "border-border bg-surface text-text-main hover:bg-surface-2"
              }`}
            >
              <p className="font-mono text-[10px] font-bold opacity-80">
                {layer.code}
              </p>
              <p className="text-xs font-semibold">{layer.title}</p>
            </button>
          );
        })}
      </div>
    </div>
  );

  return (
    <section
      id="arsitektur-3d"
      className="mx-auto max-w-7xl px-4 py-16 sm:px-6"
    >
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="mono-label text-primary-accent">
            Exploded View 3D Interaktif
          </p>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-text-main sm:text-3xl">
            Bedah 4 Lapisan di Balik Sistem Nusys Mart
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-text-sub">
            Geser tuas di bawah untuk mengurai lapisan sistem 3D, atau klik
            salah satu lapisan untuk melihat bagaimana setiap aplikasi menjaga
            keamanan dan biaya server Rp 0/bulan.
          </p>
        </div>

        <div className="w-full max-w-xs rounded-2xl border border-border bg-surface p-3.5 card-elevated">
          <div className="flex items-center justify-between text-xs font-semibold text-text-main">
            <span className="flex items-center gap-1.5">
              <Layers className="h-4 w-4 text-primary-accent" />
              Urai Lapisan 3D
            </span>
            <span className="font-mono text-primary-accent tabular-nums">
              {explode}%
            </span>
          </div>
          <input
            aria-label="Urai lapisan arsitektur 3D"
            type="range"
            min={0}
            max={100}
            value={explode}
            onChange={(e) => setExplode(Number(e.target.value))}
            className="mt-2 w-full accent-primary"
          />
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="h-[340px] overflow-hidden rounded-2xl border border-border bg-surface-2 lg:col-span-6">
          {webglReady ? (
            <SceneBoundary fallback={isometricFallback}>
              <Canvas
                camera={{ position: [0, 1.3, 5.2], fov: 42 }}
                dpr={[1, 1.5]}
              >
                <ambientLight intensity={0.85} />
                <directionalLight position={[4, 6, 4]} intensity={1.1} />
                <ExplodedSlabs
                  explodeRatio={ratio}
                  activeIndex={activeLayer}
                  onSelect={setActiveLayer}
                />
              </Canvas>
            </SceneBoundary>
          ) : (
            isometricFallback
          )}
        </div>

        <div className="flex flex-col justify-center space-y-3 lg:col-span-6">
          {ARCHITECTURE_LAYERS.map((layer, idx) => {
            const selected = idx === activeLayer;
            return (
              <button
                key={layer.code}
                type="button"
                onClick={() => setActiveLayer(idx)}
                className={`w-full rounded-2xl border p-4 text-left transition-colors ${
                  selected
                    ? "border-primary bg-surface shadow-sm"
                    : "border-border bg-surface/60 hover:bg-surface"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="mono-label text-primary-accent">
                    {layer.code}
                  </span>
                  {selected && (
                    <span className="rounded-full bg-primary-soft px-2.5 py-0.5 text-[11px] font-semibold text-primary-text">
                      Sedang Dibedah
                    </span>
                  )}
                </div>
                <h3 className="mt-1 text-sm font-bold text-text-main">
                  {layer.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-text-sub">
                  {layer.detail}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
