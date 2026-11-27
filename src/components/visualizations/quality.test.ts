import { describe, expect, it } from 'vitest'
import { chooseQuality } from './quality'

describe('chooseQuality', () => {
  it('keeps reduced-motion and narrow screens on low quality', () => {
    expect(chooseQuality({ reducedMotion: true, width: 1440, memory: 16, cores: 16, webgl: true })).toBe('low')
    expect(chooseQuality({ reducedMotion: false, width: 390, webgl: true })).toBe('low')
  })
  it('uses an explanatory fallback without WebGL', () => { expect(chooseQuality({ reducedMotion: false, width: 1440, webgl: false })).toBe('fallback') })
})
