"use client"

import { useSupplyChainStore } from "@/lib/store"
import { TrendingUp, TrendingDown, Minus } from "lucide-react"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts"

export default function MarketIntelligence() {
  const { marketTrends, competitorBenchmarks } = useSupplyChainStore()

  // Group by category
  const byCategory = marketTrends.reduce(
    (acc, trend) => {
      const existing = acc.find((c) => c.category === trend.category)
      if (existing) {
        existing.volume = (existing.volume + trend.volume) / 2
        existing.competitors += 1
        existing.growth = (existing.growth + trend.growthRate) / 2
      } else {
        acc.push({
          category: trend.category,
          volume: trend.volume,
          competitors: 1,
          growth: trend.growthRate,
        })
      }
      return acc
    },
    [] as Array<{ category: string; volume: number; competitors: number; growth: number }>,
  )

  // Group by country
  const byCountry = marketTrends.reduce(
    (acc, trend) => {
      const existing = acc.find((c) => c.country === trend.country)
      if (existing) {
        existing.volume = (existing.volume + trend.volume) / 2
        existing.suppliers += 1
        existing.growth = (existing.growth + trend.growthRate) / 2
      } else {
        acc.push({
          country: trend.country,
          volume: trend.volume,
          suppliers: 1,
          growth: trend.growthRate,
        })
      }
      return acc
    },
    [] as Array<{ country: string; volume: number; suppliers: number; growth: number }>,
  )

  const getTrendIcon = (growth: number) => {
    if (growth > 5) return <TrendingUp className="w-4 h-4 text-success" />
    if (growth < -5) return <TrendingDown className="w-4 h-4 text-destructive" />
    return <Minus className="w-4 h-4 text-muted-foreground" />
  }

  const CustomBarTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white border border-border rounded-lg p-3 shadow-lg">
          {payload.map((entry: any, index: number) => (
            <div key={index} className="flex items-center gap-2 mb-1">
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: entry.color }} />
              <span className="text-xs text-muted-foreground">{entry.name}:</span>
              <span className="text-sm font-semibold text-foreground">
                {typeof entry.value === "number" && entry.value > 1000000
                  ? `${(entry.value / 1000000).toFixed(1)}M`
                  : entry.value.toFixed(1)}
                {entry.name.includes("Growth") ? "%" : ""}
              </span>
            </div>
          ))}
        </div>
      )
    }
    return null
  }

  return (
    <div className="px-6 py-8 max-w-7xl mx-auto">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-foreground mb-2">Market Intelligence</h2>
        <p className="text-muted-foreground">Competitor benchmarking, market trends, and category growth analysis</p>
      </div>

      {/* Category Analysis */}
      <div className="bg-white border border-border rounded-lg p-6 mb-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">Category Growth Analysis</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={byCategory}>
            <CartesianGrid stroke="#e0e0e0" strokeDasharray="3 3" />
            <XAxis dataKey="category" angle={-45} textAnchor="end" height={80} stroke="#999" />
            <YAxis yAxisId="left" stroke="#999"  tickFormatter={(value) => `${value / 1000000}M`}  />
            <YAxis yAxisId="right" orientation="right" stroke="#999" />
            <Tooltip content={<CustomBarTooltip />}  />
            <Legend />
            <Bar yAxisId="left" dataKey="volume" fill="#518ac3" name="Volume" />
            <Bar yAxisId="right" dataKey="growth" fill="#65aa52" name="Growth %" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Geographic Market Analysis */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* By Country */}
        <div className="bg-white border border-border rounded-lg p-6">
          <h3 className="text-lg font-bold text-foreground mb-4">Market by Country</h3>
          <div className="space-y-3">
            {byCountry
              .sort((a, b) => b.volume - a.volume)
              .map((country) => (
                <div
                  key={country.country}
                  className="flex items-center justify-between p-3 bg-muted rounded-lg border border-border"
                >
                  <div className="flex-1">
                    <p className="font-semibold text-foreground">{country.country}</p>
                    <p className="text-xs text-muted-foreground">{country.suppliers} active suppliers</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-primary">{(country.volume / 1000000).toFixed(1)}M</p>
                    <div className="flex items-center justify-end gap-1 text-xs font-semibold mt-1">
                      {getTrendIcon(country.growth)}
                      <span
                        className={
                          country.growth > 0
                            ? "text-success"
                            : country.growth < 0
                              ? "text-destructive"
                              : "text-muted-foreground"
                        }
                      >
                        {country.growth > 0 ? "+" : ""}
                        {country.growth.toFixed(1)}%
                      </span>
                    </div>
                  </div>
                </div>
              ))}
          </div>
        </div>

        {/* Competitor Market Share */}
        <div className="bg-white border border-border rounded-lg p-6">
          <h3 className="text-lg font-bold text-foreground mb-4">Competitor Market Share</h3>
          <div className="space-y-3">
            {competitorBenchmarks
              .sort((a, b) => b.marketShare - a.marketShare)
              .map((comp) => (
                <div key={comp.name} className="flex items-center justify-between">
                  <span className="text-sm font-medium text-foreground">{comp.name}</span>
                  <div className="flex items-center gap-3">
                    <div className="w-32 h-2 bg-muted rounded-full overflow-hidden">
                      <div className="h-full bg-primary" style={{ width: `${comp.marketShare * 4}%` }} />
                    </div>
                    <span className="text-sm font-bold text-primary w-8">{comp.marketShare}%</span>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>

      {/* Category Details */}
      <div className="bg-white border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">Category Deep Dive</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {byCategory.map((cat) => (
            <div key={cat.category} className="p-4 bg-muted rounded-lg border border-border">
              <h4 className="font-semibold text-foreground mb-3">{cat.category}</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Volume</span>
                  <span className="font-medium text-foreground">{(cat.volume / 1000000).toFixed(1)}M</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Active Suppliers</span>
                  <span className="font-medium text-foreground">{cat.competitors}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Growth</span>
                  <div className="flex items-center gap-1">
                    {getTrendIcon(cat.growth)}
                    <span
                      className={
                        cat.growth > 0 ? "text-success" : cat.growth < 0 ? "text-destructive" : "text-muted-foreground"
                      }
                    >
                      {cat.growth > 0 ? "+" : ""}
                      {cat.growth.toFixed(1)}%
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
