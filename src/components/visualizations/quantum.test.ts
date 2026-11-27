import { describe, expect, it } from 'vitest'
import { bloch, hadamard, initialQubit, measure, pauliX, pauliZ } from './quantum'

describe('single-qubit gates', () => {
  it('creates an equal superposition with Hadamard and collapses by probability', () => { const state = hadamard(initialQubit); expect(state[0]).toBeCloseTo(Math.SQRT1_2); expect(measure(state, 0.1)).toBe(0); expect(measure(state, 0.9)).toBe(1) })
  it('applies Pauli gates and derives the Bloch vector', () => { expect(pauliX(initialQubit)).toEqual([0, 0, 1, 0]); expect(pauliZ(hadamard(initialQubit))[0]).toBeCloseTo(Math.SQRT1_2); expect(bloch(initialQubit)).toEqual({ x: 0, y: 0, z: 1 }) })
})
