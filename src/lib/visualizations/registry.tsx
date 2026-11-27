import dynamic from 'next/dynamic'
import type { ReactNode } from 'react'
import type { Quality } from '@/components/visualizations/quality'

const QuantumCircuit = dynamic(() => import('@/components/visualizations/quantum-circuit').then((module) => module.QuantumCircuit))
const OrbitalScene = dynamic(() => import('@/components/visualizations/orbital-scene').then((module) => module.OrbitalScene), {
  ssr: false,
  loading: () => <div className="visualization-shell">Loading the orbital scene…</div>,
})
const NetworkDemo = dynamic(() => import('@/components/visualizations/network-demo').then((module) => module.NetworkDemo))
const DataExplorer = dynamic(() => import('@/components/visualizations/data-explorer').then((module) => module.DataExplorer))

type SceneRenderer = (quality: Quality) => ReactNode

export const visualizationSceneRegistry: Readonly<Record<string, SceneRenderer>> = {
  'quantum-circuit': () => <QuantumCircuit />,
  'orbital-mechanics': (quality) => <OrbitalScene quality={quality} />,
  'neural-network': () => <NetworkDemo />,
  'data-explorer': () => <DataExplorer />,
}

export function renderVisualizationScene(type: string, quality: Quality): ReactNode | null {
  return visualizationSceneRegistry[type]?.(quality) ?? null
}
