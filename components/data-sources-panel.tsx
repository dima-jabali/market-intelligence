"use client"

import type { AlertDataSource } from "@/lib/store"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Database, Globe } from "lucide-react"

interface DataSourcesPanelProps {
  dataSources: AlertDataSource[]
}

export default function DataSourcesPanel({ dataSources }: DataSourcesPanelProps) {
  const internalSources = dataSources.filter((ds) => ds.type === "internal")
  const externalSources = dataSources.filter((ds) => ds.type === "external")

  const SourceCard = ({ source }: { source: AlertDataSource }) => (
    <div className="p-4 border border-border rounded-lg hover:bg-slate-50 transition-colors">
      <div className="flex items-start gap-3">
        <div className="mt-1 p-2 bg-slate-100 rounded">
          {source.type === "internal" ? (
            <Database className="w-4 h-4 text-slate-700" />
          ) : (
            <Globe className="w-4 h-4 text-slate-700" />
          )}
        </div>
        <div className="flex-1">
          <p className="font-semibold text-sm text-foreground">{source.name}</p>
          <p className="text-xs text-muted-foreground mt-1">{source.description}</p>
          <p className="text-xs text-muted-foreground mt-2">Updated: {source.lastUpdated}</p>
        </div>
      </div>
    </div>
  )

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Data Sources</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {/* Internal Sources */}
          <div>
            <h3 className="font-semibold text-sm text-foreground mb-3">Internal Systems</h3>
            <div className="space-y-3">
              {internalSources.length > 0 ? (
                internalSources.map((source) => <SourceCard key={source.id} source={source} />)
              ) : (
                <p className="text-sm text-muted-foreground py-2">No internal sources</p>
              )}
            </div>
          </div>

          {/* External Sources */}
          <div>
            <h3 className="font-semibold text-sm text-foreground mb-3">External Feeds</h3>
            <div className="space-y-3">
              {externalSources.length > 0 ? (
                externalSources.map((source) => <SourceCard key={source.id} source={source} />)
              ) : (
                <p className="text-sm text-muted-foreground py-2">No external sources</p>
              )}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
