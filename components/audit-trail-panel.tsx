"use client"

import type { AlertAction } from "@/lib/store"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, Send, Clock } from "lucide-react"

interface AuditTrailPanelProps {
  actions: AlertAction[]
  alertId: string
}

export default function AuditTrailPanel({ actions, alertId }: AuditTrailPanelProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Action History</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {actions.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-sm text-muted-foreground">No actions taken yet</p>
              <p className="text-xs text-muted-foreground mt-2">Actions will appear here</p>
            </div>
          ) : (
            <div className="space-y-4">
              {actions.map((action, idx) => (
                <div key={action.id} className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <div>
                      {action.status === "completed" ? (
                        <CheckCircle className="w-5 h-5 text-green-600" />
                      ) : action.status === "sent" ? (
                        <Send className="w-5 h-5 text-blue-600" />
                      ) : (
                        <Clock className="w-5 h-5 text-yellow-600" />
                      )}
                    </div>
                    {idx < actions.length - 1 && <div className="w-0.5 h-8 bg-border my-2" />}
                  </div>
                  <div className="pb-4 flex-1">
                    <div className="flex items-center justify-between">
                      <p className="font-semibold text-sm text-foreground">
                        {action.type === "rfq"
                          ? "RFQ Sent"
                          : action.type === "inquiry"
                            ? "Inquiry Email"
                            : "Meeting Request"}
                      </p>
                      <Badge
                        className={
                          action.status === "completed"
                            ? "bg-green-100 text-green-900"
                            : action.status === "sent"
                              ? "bg-blue-100 text-blue-900"
                              : "bg-yellow-100 text-yellow-900"
                        }
                      >
                        {action.status.charAt(0).toUpperCase() + action.status.slice(1)}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mt-1">{action.supplierName}</p>
                    <p className="text-xs text-slate-600 mt-2">{new Date(action.timestamp).toLocaleString()}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
