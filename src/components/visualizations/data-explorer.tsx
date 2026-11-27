'use client'

import { useEffect, useRef, useState } from 'react'
import * as d3 from 'd3'

const sample = [4, 7, 6, 11, 9, 13, 12, 17, 15, 19, 18, 23].map((value, month) => ({ month: month + 1, value }))
export function DataExplorer() {
  const svg = useRef<SVGSVGElement>(null)
  const [limit, setLimit] = useState(12)
  useEffect(() => {
    if (!svg.current) return
    const data = sample.slice(0, limit), width = 680, height = 240, margin = { top: 15, right: 18, bottom: 28, left: 32 }
    const root = d3.select(svg.current); root.selectAll('*').remove(); root.attr('viewBox', `0 0 ${width} ${height}`)
    const x = d3.scaleLinear().domain([1, 12]).range([margin.left, width - margin.right]); const y = d3.scaleLinear().domain([0, 25]).range([height - margin.bottom, margin.top])
    root.append('g').attr('transform', `translate(0,${height - margin.bottom})`).call(d3.axisBottom(x).ticks(6)).attr('color', '#77758a')
    root.append('g').attr('transform', `translate(${margin.left},0)`).call(d3.axisLeft(y).ticks(5)).attr('color', '#77758a')
    root.append('path').datum(data).attr('fill', 'none').attr('stroke', '#a581ff').attr('stroke-width', 2.5).attr('d', d3.line<{ month: number; value: number }>().x((d) => x(d.month)).y((d) => y(d.value)).curve(d3.curveMonotoneX))
    root.append('g').selectAll('circle').data(data).join('circle').attr('cx', (d) => x(d.month)).attr('cy', (d) => y(d.value)).attr('r', 4).attr('fill', '#78d9ed')
  }, [limit])
  return <div className="experiment-widget"><strong>Illustrative trend explorer</strong><p>This generated sample is for interaction only and does not represent measured research data.</p><label>Visible observations <input type="range" min="3" max="12" step="1" value={limit} onChange={(e) => setLimit(Number(e.target.value))}/><span>{limit}</span></label><svg ref={svg} className="chart" role="img" aria-label={`${limit} illustrative values plotted by observation number`}/><small>Horizontal axis: observation index. Vertical axis: illustrative value. No statistical inference is implied.</small></div>
}
