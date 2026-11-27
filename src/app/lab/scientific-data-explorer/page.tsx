import type { Metadata } from 'next'
import { ExperimentView } from '@/components/visualizations/experiment-view'
export const metadata: Metadata = { title: 'Scientific Data Explorer' }
export default function ScientificDataExplorer() { return <><header className="page-header"><span className="eyebrow">Lab / data literacy</span><h1>Scientific data explorer</h1><p>Filter a small illustrative series and inspect how the plotted values update.</p></header><article className="detail-copy"><ExperimentView type="data-explorer"/><h2>Interpretation and limitations</h2><p>The displayed sequence is generated sample data for demonstrating filtering and plotting. It is not measured data and supports no scientific claim or statistical inference.</p></article></> }
