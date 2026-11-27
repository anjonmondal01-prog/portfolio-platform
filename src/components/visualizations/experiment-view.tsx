'use client'

import { useEffect, useState } from 'react'
import { chooseQuality, type Quality } from './quality'
import { renderVisualizationScene } from '@/lib/visualizations/registry'

export function ExperimentView({ type }: { type: string }) {
  const [quality, setQuality] = useState<Quality>('low')
  useEffect(() => {
    const query = matchMedia('(prefers-reduced-motion: reduce)')
    const measure = () => {
      const webgl = Boolean(document.createElement('canvas').getContext('webgl2') || document.createElement('canvas').getContext('webgl'))
      const nav = navigator as Navigator & { deviceMemory?: number }
      setQuality(chooseQuality({ reducedMotion: query.matches, width: innerWidth, memory: nav.deviceMemory, cores: navigator.hardwareConcurrency, webgl }))
    }
    measure(); addEventListener('resize', measure); query.addEventListener('change', measure)
    return () => { removeEventListener('resize', measure); query.removeEventListener('change', measure) }
  }, [])
  return <div className="visualization-shell" data-quality={quality}>
    {quality === 'fallback' ? <div><strong>Accessible model view</strong><span>Your browser does not support WebGL. The scientific notes and model parameters remain available below.</span></div> : renderVisualizationScene(type, quality) ?? <div><strong>Experiment controls</strong><span>Select a supported scene type in the CMS to attach an interactive visualization.</span></div>}
  </div>
}
