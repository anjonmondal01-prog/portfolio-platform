'use client'

import { Canvas, useFrame } from '@react-three/fiber'
import { useRef, useState } from 'react'
import type { Mesh } from 'three'
import type { Quality } from './quality'

function Bodies({ speed }: { speed: number }) {
  const orbit = useRef<Mesh>(null)
  useFrame((_, delta) => { if (orbit.current) orbit.current.rotation.y += delta * speed * 0.22 })
  return <>
    <mesh><sphereGeometry args={[0.48, 32, 32]}/><meshStandardMaterial color="#b68cff" emissive="#5736a0" emissiveIntensity={0.75}/></mesh>
    <mesh ref={orbit} position={[0, 0, 0]}><mesh position={[2, 0, 0]}><sphereGeometry args={[0.18, 24, 24]}/><meshStandardMaterial color="#78d9ed" emissive="#14687a" emissiveIntensity={0.5}/></mesh></mesh>
  </>
}
export function OrbitalScene({ quality }: { quality: Quality }) {
  const [speed, setSpeed] = useState(1)
  return <div className="experiment-widget"><strong>Two-body orbital sketch</strong><p>Adjust angular speed. This visual uses a simplified circular orbit, not a general numerical integration of arbitrary initial conditions.</p><div className="orbital-canvas"><Canvas dpr={quality === 'high' ? [1, 2] : 1} camera={{ position: [0, 2.8, 6], fov: 44 }}><ambientLight intensity={1.5}/><pointLight position={[4, 5, 5]} intensity={28}/><Bodies speed={speed}/></Canvas></div><label>Time scale <input type="range" min="0" max="3" step="0.1" value={speed} onChange={(e) => setSpeed(Number(e.target.value))}/><span>{speed.toFixed(1)}×</span></label><small>Newtonian two-body educational illustration with circular-orbit simplification. It does not model perturbations or provide mission-planning accuracy.</small></div>
}
