"use client"

import type { DetailedAlert } from "@/lib/store"
import { AlertTriangle, Calendar } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

interface AlertDetailHeaderProps {
  alert: DetailedAlert
}

export default function AlertDetailHeader({ alert }: AlertDetailHeaderProps) {
  const severityColors: Record<string, string> = {
    critical: "bg-destructive text-white",
    high: "bg-orange-600 text-white",
    medium: "bg-yellow-600 text-white",
    low: "bg-blue-600 text-white",
  }

  const categoryColors: Record<string, string> = {
    trade: "bg-purple-100 text-purple-900",
    competitor: "bg-blue-100 text-blue-900",
    compliance: "bg-green-100 text-green-900",
    geopolitical: "bg-red-100 text-red-900",
  }

  return (
    <Card className="border-2 border-destructive/20">
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-start gap-4">
            <div className="mt-1">
              <AlertTriangle className="w-8 h-8 text-destructive" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground mb-2">{alert.title}</h1>
              <p className="text-muted-foreground mb-4">{alert.summary}</p>
              <div className="flex gap-2 flex-wrap">
                <Badge className={severityColors[alert.severity]}>
                  {alert.severity.charAt(0).toUpperCase() + alert.severity.slice(1)} Severity
                </Badge>
                <Badge className={categoryColors[alert.category]}>
                  {alert.category.charAt(0).toUpperCase() + alert.category.slice(1)}
                </Badge>
                <Badge variant="outline">
                  {alert.triggerType === "external+internal" ? "External + Internal" : alert.triggerType}
                </Badge>
              </div>
            </div>
          </div>
          <div className="text-right">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Calendar className="w-4 h-4" />
              {new Date(alert.date).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
