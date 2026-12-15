import { Component, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { SHADER_PALETTE } from '../../data/productsCatalog'
import { canUseWebGL } from '../../lib/webgl'
import { useTheme } from '../../modules/theme/ThemeProvider'

const VERTEX_SHADER = `
  varying vec2 vUv;
  uniform float uTime;
  void main() {
    vUv = uv;
    vec3 pos = position;
    float wave = sin(pos.x * 1.4 + uTime * 0.45) * 0.14 + cos(pos.y * 1.2 + uTime * 0.35) * 0.12;
    pos.z += wave;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`

const FRAGMENT_SHADER = `
  varying vec2 vUv;
  uniform float uTime;
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform vec3 uColorC;

  void main() {
    float n1 = sin(vUv.x * 3.1 + uTime * 0.28) * cos(vUv.y * 2.6 - uTime * 0.22);
    float n2 = sin((vUv.x + vUv.y) * 4.2 - uTime * 0.18);
    float blend1 = smoothstep(-0.8, 0.9, n1);
    float blend2 = smoothstep(0.15, 0.95, n2 * 0.5 + 0.5) * 0.22;
    vec3 base = mix(uColorA, uColorB, blend1);
    vec3 finalColor = mix(base, uColorC, blend2);
    gl_FragColor = vec4(finalColor, 0.85);
  }
`

function ShaderMesh({ isDark, active }: { isDark: boolean; active: boolean }) {
  const matRef = useRef<THREE.ShaderMaterial | null>(null)
  const palette = isDark ? SHADER_PALETTE.dark : SHADER_PALETTE.light

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uColorA: { value: new THREE.Color(palette.colorA) },
      uColorB: { value: new THREE.Color(palette.colorB) },
      uColorC: { value: new THREE.Color(palette.colorC) },
    }),
    [palette.colorA, palette.colorB, palette.colorC],
  )

  useFrame((_, delta) => {
    if (!active || !matRef.current) return
    matRef.current.uniforms.uTime.value += Math.min(delta, 0.05)
  })

  return (
    <mesh rotation={[-0.2, 0, 0]} scale={[7.5, 4.5, 1]}>
      <planeGeometry args={[1, 1, 28, 28]} />
      <shaderMaterial
        ref={matRef}
        vertexShader={VERTEX_SHADER}
        fragmentShader={FRAGMENT_SHADER}
        uniforms={uniforms}
        transparent
      />
    </mesh>
  )
}

class CanvasBoundary extends Component<{ fallback: ReactNode; children: ReactNode }, { hasError: boolean }> {
  state = { hasError: false }
  static getDerivedStateFromError() {
    return { hasError: true }
  }
  render() {
    if (this.state.hasError) return this.props.fallback
    return this.props.children
  }
}

export function ShaderGradientCanvas() {
  const { theme } = useTheme()
  const containerRef = useRef<HTMLDivElement | null>(null)
  const [webglReady, setWebglReady] = useState(false)
  const [inView, setInView] = useState(true)

  useEffect(() => {
    setWebglReady(canUseWebGL())
  }, [])

  useEffect(() => {
    const el = containerRef.current
    if (!el || typeof IntersectionObserver === 'undefined') return
    const obs = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.05 },
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  const fallback = (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 bg-gradient-to-br from-bg via-surface-2 to-primary-soft/40 opacity-80"
    />
  )

  return (
    <div ref={containerRef} aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {webglReady ? (
        <CanvasBoundary fallback={fallback}>
          <Canvas
            dpr={[1, 1.5]}
            camera={{ position: [0, 0, 2.8], fov: 45 }}
            gl={{ antialias: false, powerPreference: 'low-power', alpha: true }}
          >
            <ShaderMesh isDark={theme === 'dark'} active={inView} />
          </Canvas>
        </CanvasBoundary>
      ) : (
        fallback
      )}
    </div>
  )
}
