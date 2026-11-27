'use client'

import { useMemo, useState } from 'react'

function sigmoid(x: number) { return 1 / (1 + Math.exp(-x)) }
export function NetworkDemo() {
  const [input, setInput] = useState(0.4)
  const [weight, setWeight] = useState(1.2)
  const activation = useMemo(() => sigmoid(input * weight), [input, weight])
  return <div className="experiment-widget"><strong>One-neuron forward pass</strong><p>y = sigmoid(x × w); change the input and weight to recalculate the activation.</p><label>Input x <input type="range" min="-3" max="3" step="0.1" value={input} onChange={(e) => setInput(Number(e.target.value))}/><span>{input.toFixed(1)}</span></label><label>Weight w <input type="range" min="-3" max="3" step="0.1" value={weight} onChange={(e) => setWeight(Number(e.target.value))}/><span>{weight.toFixed(1)}</span></label><div className="activation-bar"><span style={{ width: `${activation * 100}%` }}/></div><div className="vector-readout">Activation: {activation.toFixed(4)}</div><small>A single-neuron educational example. It does not represent a trained or production model.</small></div>
}
