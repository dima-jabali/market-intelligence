"use client"

import type { Supplier } from "@/lib/store"
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

interface GeographicDistributionProps {
  suppliers: Supplier[]
}

export default function GeographicDistribution({ suppliers }: GeographicDistributionProps) {
  // Aggregate data by country for visualization
  const countryData = suppliers.reduce(
    (acc, supplier) => {
      const existing = acc.find((c) => c.country === supplier.country)
      if (existing) {
        existing.count += 1
        existing.avgScore = (existing.avgScore * (existing.count - 1) + supplier.scoreOverall) / existing.count
      } else {
        acc.push({
          country: supplier.country,
          count: 1,
          avgScore: supplier.scoreOverall,
          x: supplier.geo.lng,
          y: supplier.geo.lat,
          r: 5,
        })
      }
      return acc
    },
    [] as Array<{ country: string; count: number; avgScore: number; x: number; y: number; r: number }>,
  )

  return (
    <div className="bg-white border border-border rounded-lg p-6">
      <h3 className="text-lg font-bold text-foreground mb-4">Geographic Distribution</h3>
      
      <ResponsiveContainer width="100%" height={250} className="**:focus:outline-none">
        <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
          <CartesianGrid stroke="#e5e5e5" />
          <XAxis dataKey="x" type="number" name="Longitude" domain={[70, 140]} />
          <YAxis dataKey="y" type="number" name="Latitude" domain={[0, 40]} />
          <Tooltip
            cursor={{ strokeDasharray: "3 3" }}
            content={({ active, payload }) => {
              if (active && payload && payload.length) {
                const data = payload[0].payload as any
                return (
                  <div className="bg-white border border-border rounded p-2 shadow-lg">
                    <p className="text-xs font-semibold">{data.country}</p>
                    <p className="text-xs">{data.count} suppliers</p>
                    <p className="text-xs">Score: {Math.round(data.avgScore)}</p>
                  </div>
                )
              }
              return null
            }}
          />
          <Scatter name="Suppliers" data={countryData} fill="#0052cc" />
        </ScatterChart>
      </ResponsiveContainer>

      <div className="mt-4 grid grid-cols-2 md:grid-cols-3 gap-2">
        {countryData.map((c) => (
          <div key={c.country} className="p-2 bg-muted rounded border border-border">
            <p className="text-xs font-semibold text-foreground">{c.country}</p>
            <p className="text-xs text-muted-foreground">
              {c.count} suppliers • {Math.round(c.avgScore)} avg score
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}
