export type Qubit = [number, number, number, number]
export const initialQubit: Qubit = [1, 0, 0, 0]
export function hadamard([a, b, c, d]: Qubit): Qubit { const k = Math.SQRT1_2; return [k * (a + c), k * (b + d), k * (a - c), k * (b - d)] }
export function pauliX([a, b, c, d]: Qubit): Qubit { return [c, d, a, b] }
export function pauliZ([a, b, c, d]: Qubit): Qubit { return [a, b, -c, -d] }
export function measure([a, b]: Qubit, random = Math.random()): 0 | 1 { const probabilityZero = a * a + b * b; return random < probabilityZero ? 0 : 1 }
export function bloch([a, b, c, d]: Qubit) { return { x: 2 * (a * c + b * d), y: 2 * (b * c - a * d), z: a * a + b * b - c * c - d * d } }
