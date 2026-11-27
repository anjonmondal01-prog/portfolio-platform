import { describe, expect, it } from 'vitest'
import { renderVisualizationScene, visualizationSceneRegistry } from './registry'

describe('visualization scene registry', () => {
  it('registers the supported educational scenes', () => {
    expect(Object.keys(visualizationSceneRegistry).sort()).toEqual([
      'data-explorer',
      'neural-network',
      'orbital-mechanics',
      'quantum-circuit',
    ])
  })

  it('returns a scene renderer for a supported type and null for an unknown type', () => {
    expect(renderVisualizationScene('quantum-circuit', 'low')).not.toBeNull()
    expect(renderVisualizationScene('unconfigured-scene', 'low')).toBeNull()
  })
})
