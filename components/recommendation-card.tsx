"use client"

import type { RecommendedSupplier } from "@/lib/store"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Send, Mail, AlertCircle } from "lucide-react"
import { useState } from "react"
import WorkflowActions from "./workflow-actions"

interface RecommendationCardProps {
  supplier: RecommendedSupplier
  alertId: string
}

export default function RecommendationCard({ supplier, alertId }: RecommendationCardProps) {
  const [showWorkflow, setShowWorkflow] = useState(false)

  const isNew = supplier.type === "new"

  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardContent className="p-5">
        <div className="mb-4">
          <div className="flex items-start justify-between mb-2">
            <h4 className="font-semibold text-foreground">{supplier.name}</h4>
            <Badge className={isNew ? "bg-blue-100 text-blue-900" : "bg-green-100 text-green-900"}>
              {isNew ? "New" : "Existing"}
            </Badge>
          </div>
          <p className="text-sm text-muted-foreground">{supplier.country}</p>
        </div>

        {supplier.material && <p className="text-xs text-muted-foreground mb-3">Material: {supplier.material}</p>}

        {/* Certifications */}
        <div className="mb-4">
          <div className="flex gap-1 flex-wrap">
            {supplier.certifications.map((cert) => (
              <Badge key={cert} variant="outline" className="text-xs">
                {cert}
              </Badge>
            ))}
          </div>
        </div>

        {/* Performance Indicators */}
        <div className="grid grid-cols-2 gap-2 mb-4 text-xs">
          {supplier.costAdvantage && (
            <div className="p-2 bg-slate-50 rounded">
              <p className="text-muted-foreground">Cost</p>
              <p className="font-semibold text-foreground">{supplier.costAdvantage}</p>
            </div>
          )}
          <div className="p-2 bg-slate-50 rounded">
            <p className="text-muted-foreground">Lead Time</p>
            <p className="font-semibold text-foreground">{supplier.leadTime}</p>
          </div>
        </div>

        {/* Notes & Source */}
        <p className="text-xs text-muted-foreground mb-3 line-clamp-2">{supplier.notes}</p>
        {supplier.source && (
          <p className="text-xs text-slate-600 mb-4 flex items-start gap-1">
            <AlertCircle className="w-3 h-3 mt-0.5 flex-shrink-0" />
            Source: {supplier.source}
          </p>
        )}

        {/* Action Buttons */}
        <div className="flex gap-2">
          {!isNew ? (
            <Button
              size="sm"
              className="flex-1 bg-slate-700 hover:bg-slate-800 text-white"
              onClick={() => setShowWorkflow(true)}
            >
              <Send className="w-3 h-3 mr-1" />
              Send RFQ
            </Button>
          ) : (
            <Button
              size="sm"
              className="flex-1 bg-slate-700 hover:bg-slate-800 text-white"
              onClick={() => setShowWorkflow(true)}
            >
              <Mail className="w-3 h-3 mr-1" />
              Send Inquiry
            </Button>
          )}
        </div>

        {/* Workflow Modal */}
        {showWorkflow && (
          <WorkflowActions supplier={supplier} alertId={alertId} isNew={isNew} onClose={() => setShowWorkflow(false)} />
        )}
      </CardContent>
    </Card>
  )
}
