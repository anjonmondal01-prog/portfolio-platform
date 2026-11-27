import type { Metadata } from 'next'
import { ExperimentView } from '@/components/visualizations/experiment-view'
export const metadata: Metadata = { title: 'Neural Network Visualizer' }
export default function NeuralNetworkVisualizer() { return <><header className="page-header"><span className="eyebrow">Lab / machine learning</span><h1>Neural network visualizer</h1><p>Change the input and weight in a one-neuron forward propagation example.</p></header><article className="detail-copy"><ExperimentView type="neural-network"/><h2>Model and limitations</h2><p>The calculation is y = sigmoid(x × w), with one scalar input, one weight, and one activation. It does not represent a trained network or any particular model's results.</p></article></> }
