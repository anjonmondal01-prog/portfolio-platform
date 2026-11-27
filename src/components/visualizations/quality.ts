export type Quality = 'high' | 'medium' | 'low' | 'fallback'

export function chooseQuality(input: { reducedMotion: boolean; width: number; memory?: number; cores?: number; webgl: boolean }): Quality {
  if (!input.webgl) return 'fallback'
  if (input.reducedMotion || input.width < 480 || (input.memory !== undefined && input.memory <= 4) || (input.cores !== undefined && input.cores <= 4)) return 'low'
  if (input.width < 1100 || (input.memory !== undefined && input.memory <= 8)) return 'medium'
  return 'high'
}
