"use client"

import { useSupplyChainStore } from "@/lib/store"
import { XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, AreaChart, Area } from "recharts"

export default function SourcingTrends() {
  const { marketTrends } = useSupplyChainStore()

  // Aggregate trends by category
  const categoryTrends = marketTrends.reduce(
    (acc, trend) => {
      const existing = acc.find((c) => c.category === trend.category)
      if (existing) {
        existing.volume = (existing.volume + trend.volume) / 2
        existing.growthRate = (existing.growthRate + trend.growthRate) / 2
      } else {
        acc.push({
          category: trend.category,
          volume: trend.volume,
          growthRate: trend.growthRate,
        })
      }
      return acc
    },
    [] as Array<{ category: string; volume: number; growthRate: number }>,
  )

  // Create time series data
  const timeSeriesData = Array.from({ length: 12 }, (_, i) => {
    const month = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][i]
    return {
      month,
      "Fashion & Apparel": 2400000 + Math.sin(i * 0.5) * 500000,
      "Home Textiles": 1800000 + Math.cos(i * 0.4) * 300000,
      Sportswear: 1200000 + Math.sin(i * 0.3) * 200000,
    }
  })

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white border border-border rounded-lg p-3 shadow-lg">
          {payload.map((entry: any, index: number) => (
            <div key={index} className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: entry.color }} />
              <span className="text-xs text-muted-foreground">{entry.name}:</span>
              <span className="text-sm font-semibold text-foreground">{(entry.value / 1000000).toFixed(1)}M</span>
            </div>
          ))}
        </div>
      )
    }
    return null
  }

  return (
    <div className="bg-white border border-border rounded-lg p-6">
      <div className="flex justify-between items-center mb-4">
        <div>
          <h3 className="text-lg font-semibold text-foreground">Sourcing Volume Trends</h3>

          <p className="text-sm text-muted-foreground">12-month projection</p>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={300}>
        <AreaChart data={timeSeriesData}>
          <CartesianGrid stroke="#e0e0e0" strokeDasharray="3 3" />
          
          <XAxis dataKey="month" stroke="#999" />
          
          <YAxis stroke="#999" tickFormatter={(value) => `${value / 1000000}M`} />
          
          <Tooltip content={<CustomTooltip />} />
          
          <Legend />
          
          <Area
            dataKey="Fashion & Apparel"
            stackId="1"
            stroke="#0a68c7"
            fill="#4b759f"
            fillOpacity={0.25}
          />
          
          <Area  dataKey="Home Textiles" stackId="1" stroke="#7c953f" fill="#949b81" fillOpacity={0.2} />
          
          <Area  dataKey="Sportswear" stackId="1" stroke="#34b5c6" fill="#83b5bb" fillOpacity={0.15} />
        </AreaChart>
      </ResponsiveContainer>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { category: "Fashion & Apparel", volume: 2.3, growth: 5.2 },
          { category: "Home Textiles", volume: 1.8, growth: 3.1 },
          { category: "Sportswear", volume: 1.2, growth: 8.7 },
        ].map((trend) => (
          <div key={trend.category} className="p-4 bg-muted rounded-lg border border-border">
            <p className="text-sm font-semibold text-foreground mb-2">{trend.category}</p>
            <p className="text-2xl font-bold text-primary mb-1">{trend.volume}M</p>
            <p className={`text-sm font-medium ${trend.growth > 0 ? "text-success" : "text-destructive"}`}>
              {trend.growth > 0 ? "+" : ""}
              {trend.growth}% YoY
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}
