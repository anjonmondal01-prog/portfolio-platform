'use client'

import { useState } from 'react'
import { bloch, hadamard, initialQubit, measure, pauliX, pauliZ, type Qubit } from './quantum'

export function QuantumCircuit() {
  const [state, setState] = useState<Qubit>(initialQubit)
  const [result, setResult] = useState<number | null>(null)
  const vector = bloch(state)
  const apply = (gate: (q: Qubit) => Qubit) => { setState((q) => gate(q)); setResult(null) }
  function measureQubit() { const m = measure(state); setResult(m); setState(m ? [0, 0, 1, 0] : [1, 0, 0, 0]) }
  return <div className="experiment-widget"><strong>Single-qubit circuit</strong><p>Apply gates, inspect the normalized state vector, then sample a measurement.</p><div className="control-row"><button onClick={() => apply(hadamard)}>H</button><button onClick={() => apply(pauliX)}>X</button><button onClick={() => apply(pauliZ)}>Z</button><button onClick={measureQubit}>Measure</button><button onClick={() => { setState(initialQubit); setResult(null) }}>Reset</button></div><div className="vector-readout">|ψ⟩ = ({state.map((v) => v.toFixed(3)).join(', ')})</div><div className="vector-readout">Bloch vector: x {vector.x.toFixed(2)} · y {vector.y.toFixed(2)} · z {vector.z.toFixed(2)} {result !== null && `· outcome ${result}`}</div><small>Illustrative single-qubit state-vector model. Measurement uses probabilistic sampling; it is not a quantum hardware connection.</small></div>
}
