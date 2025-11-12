"use client"

import type { CompetitorBenchmark as CompetitorBenchmarkType } from "@/lib/store"
import { Legend, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from "recharts"

interface CompetitorBenchmarkProps {
  benchmarks: CompetitorBenchmarkType[]
}

export default function CompetitorBenchmark({ benchmarks }: CompetitorBenchmarkProps) {
  const radarData = benchmarks.map((b) => ({
    name: b.name,
    sourcing: b.sourcing,
    quality: b.quality,
    innovation: b.innovation,
    sustainability: b.sustainability,
  }))

  const colors = ["#2967a6", "#1e7516", "#9233a1", "#4d2ca6", "#b3df60", "#e3d807"]

  return (
    <div className="bg-white border border-border rounded-lg p-6">
      <h3 className="text-lg font-semibold text-foreground mb-4">Competitor Benchmarking</h3>
      <ResponsiveContainer width="100%" height={300} className="**:focus:outline-none">
        <RadarChart data={radarData}>
          <PolarGrid stroke="#e0e0e0" />
          <PolarAngleAxis dataKey="name" tick={{ fontSize: 12, fill: "#666" }} />
          <PolarRadiusAxis angle={90} domain={[0, 100]} stroke="#ccc" />
          <Radar  name="Sourcing" dataKey="sourcing" stroke={colors[0]} fill={colors[0]} fillOpacity={0.15} />
          <Radar name="Quality" dataKey="quality" stroke={colors[1]} fill={colors[1]} fillOpacity={0.15} />
          <Radar name="Innovation" dataKey="innovation" stroke={colors[2]} fill={colors[2]} fillOpacity={0.15} />
          <Radar
            name="Sustainability"
            dataKey="sustainability"
            stroke={colors[3]}
            fill={colors[3]}
            fillOpacity={0.15}
          />

          <Legend wrapperStyle={{ fontSize: 12, paddingTop: 30 }} />
        </RadarChart>
      </ResponsiveContainer>

      <div className="mt-6 grid grid-cols-2 gap-2">
        {benchmarks.map((b) => (
          <div key={b.name} className="flex justify-between items-center p-2 bg-muted rounded border border-border">
            <span className="text-xs font-semibold text-foreground">{b.name}</span>
            <span className="text-sm font-bold text-primary">{b.marketShare}%</span>
          </div>
        ))}
      </div>
    </div>
  )
}
