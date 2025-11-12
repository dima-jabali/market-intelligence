"use client"

import { useSupplyChainStore } from "@/lib/store"
import { AlertCircle, TrendingUp, Users, Zap } from "lucide-react"
import SupplierScoreCard from "./supplier-score-card"
import RiskAlertsPanel from "./risk-alerts-panel"
import CompetitorBenchmark from "./competitor-benchmark"
import GeographicDistribution from "./geographic-distribution"
import SourcingTrends from "./sourcing-trends"

export default function Dashboard() {
  const { suppliers, riskAlerts, getHighRiskSuppliers, getTopSuppliers, competitorBenchmarks } = useSupplyChainStore()

  const avgScore = Math.round(suppliers.reduce((sum, s) => sum + s.scoreOverall, 0) / suppliers.length)
  const activeCount = suppliers.filter((s) => s.status === "active").length
  const criticalAlerts = riskAlerts.filter((a) => a.severity === "critical").length

  return (
    <div className="px-6 py-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-foreground mb-2">Supply Chain Dashboard</h2>
        <p className="text-muted-foreground">Real-time overview of sourcing operations and market intelligence</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-white border border-border rounded-lg p-6">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground mb-1">Avg Supplier Score</p>
              <p className="text-3xl font-bold text-foreground">{avgScore}</p>
              <p className="text-xs text-success mt-2 flex items-center gap-1">
                <TrendingUp className="w-3 h-3" /> +2.3% this month
              </p>
            </div>
            <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-accent" />
            </div>
          </div>
        </div>

        <div className="bg-white border border-border rounded-lg p-6">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground mb-1">Active Suppliers</p>
              <p className="text-3xl font-bold text-foreground">{activeCount}</p>
              <p className="text-xs text-muted-foreground mt-2">{suppliers.length} total</p>
            </div>
            <div className="w-12 h-12 bg-info/10 rounded-lg flex items-center justify-center">
              <Users className="w-6 h-6 text-info" />
            </div>
          </div>
        </div>

        <div className="bg-white border border-border rounded-lg p-6">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground mb-1">Critical Alerts</p>
              <p className="text-3xl font-bold text-destructive">{criticalAlerts}</p>
              <p className="text-xs text-muted-foreground mt-2">{riskAlerts.length} total alerts</p>
            </div>
            <div className="w-12 h-12 bg-destructive/10 rounded-lg flex items-center justify-center">
              <AlertCircle className="w-6 h-6 text-destructive" />
            </div>
          </div>
        </div>

        <div className="bg-white border border-border rounded-lg p-6">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground mb-1">Risk Coverage</p>
              <p className="text-3xl font-bold text-primary">94%</p>
              <p className="text-xs text-success mt-2">All suppliers monitored</p>
            </div>
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
              <Zap className="w-6 h-6 text-primary" />
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {/* Left Column */}
        <div className="lg:col-span-2 space-y-6">
          {/* Sourcing Trends */}
          <SourcingTrends />

          {/* Geographic Distribution */}
          <GeographicDistribution suppliers={suppliers} />
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Risk Alerts */}
          <RiskAlertsPanel alerts={riskAlerts.slice(0, 6)} />
        </div>
      </div>

      {/* Bottom Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Suppliers */}
        <div className="bg-white border border-border rounded-lg p-6">
          <h3 className="text-lg font-bold text-foreground mb-4">Top Performing Suppliers</h3>
          <div className="space-y-3">
            {getTopSuppliers().map((supplier) => (
              <SupplierScoreCard key={supplier.id} supplier={supplier} />
            ))}
          </div>
        </div>

        {/* Competitor Benchmark */}
        <CompetitorBenchmark benchmarks={competitorBenchmarks} />
      </div>
    </div>
  )
}
