"use client"

import type { Supplier } from "@/lib/store"
import { AlertCircle, CheckCircle } from "lucide-react"

interface SupplierScoreCardProps {
  supplier: Supplier
}

export default function SupplierScoreCard({ supplier }: SupplierScoreCardProps) {
  const getRiskColor = (level: string) => {
    switch (level) {
      case "critical":
        return "text-destructive bg-destructive/10"
      case "high":
        return "text-warning bg-warning/10"
      case "medium":
        return "text-accent bg-accent/10"
      case "low":
        return "text-success bg-success/10"
      default:
        return "text-info bg-info/10"
    }
  }

  const getRiskIcon = (level: string) => {
    switch (level) {
      case "critical":
      case "high":
        return <AlertCircle className="w-4 h-4" />
      case "low":
        return <CheckCircle className="w-4 h-4" />
      default:
        return <AlertCircle className="w-4 h-4" />
    }
  }

  return (
    <div className="flex items-center justify-between p-4 bg-muted rounded-lg border border-border hover:border-primary/30 transition-all">
      <div className="flex-1">
        <div className="flex items-center gap-3 mb-2">
          <h4 className="font-semibold text-foreground">{supplier.name}</h4>
          <span className="text-xs px-2 py-1 bg-secondary text-foreground rounded">{supplier.country}</span>
        </div>
        <div className="flex gap-4 text-xs">
          <span className="text-muted-foreground">
            Quality: <span className="font-semibold text-foreground">{supplier.scoreQuality}</span>
          </span>
          <span className="text-muted-foreground">
            Reliability: <span className="font-semibold text-foreground">{supplier.scoreReliability}</span>
          </span>
          <span className="text-muted-foreground">
            Cost: <span className="font-semibold text-foreground">{supplier.scoreCost}</span>
          </span>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <div className="text-right">
          <p className="text-2xl font-bold text-primary">{supplier.scoreOverall}</p>
          <p className="text-xs text-muted-foreground">Overall</p>
        </div>
        <div className={`flex items-center gap-2 px-3 py-2 rounded-lg ${getRiskColor(supplier.riskLevel)}`}>
          {getRiskIcon(supplier.riskLevel)}
          <span className="text-xs font-semibold capitalize">{supplier.riskLevel}</span>
        </div>
      </div>
    </div>
  )
}
