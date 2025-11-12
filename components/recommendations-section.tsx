"use client"

import type { DetailedAlert } from "@/lib/store"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Send, CheckCircle, Clock } from "lucide-react"
import RecommendationCard from "./recommendation-card"

interface RecommendationsSectionProps {
  alert: DetailedAlert
}

export default function RecommendationsSection({ alert }: RecommendationsSectionProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Recommendations & Action Plan</CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="suppliers" className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-6">
            <TabsTrigger value="suppliers">Recommended Suppliers</TabsTrigger>
            <TabsTrigger value="strategic">Strategic Options</TabsTrigger>
            <TabsTrigger value="actions">Action History</TabsTrigger>
          </TabsList>

          {/* Suppliers Tab */}
          <TabsContent value="suppliers" className="space-y-6">
            <div>
              <h3 className="font-semibold text-sm text-foreground mb-4 flex items-center gap-2">
                <Badge className="bg-green-100 text-green-900">Existing Suppliers</Badge>
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {alert.recommendations.existing.length > 0 ? (
                  alert.recommendations.existing.map((supplier) => (
                    <RecommendationCard key={supplier.id} supplier={supplier} alertId={alert.id} />
                  ))
                ) : (
                  <p className="text-sm text-muted-foreground col-span-2">No existing supplier recommendations</p>
                )}
              </div>
            </div>

            <div className="border-t pt-6">
              <h3 className="font-semibold text-sm text-foreground mb-4 flex items-center gap-2">
                <Badge className="bg-blue-100 text-blue-900">New Suppliers (Sourced)</Badge>
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {alert.recommendations.new.length > 0 ? (
                  alert.recommendations.new.map((supplier) => (
                    <RecommendationCard key={supplier.id} supplier={supplier} alertId={alert.id} />
                  ))
                ) : (
                  <p className="text-sm text-muted-foreground col-span-2">No new supplier recommendations</p>
                )}
              </div>
            </div>
          </TabsContent>

          {/* Strategic Tab */}
          <TabsContent value="strategic" className="space-y-4">
            {alert.recommendations.strategic.map((rec, idx) => (
              <div key={idx} className="p-4 border border-border rounded-lg hover:bg-slate-50 transition-colors">
                <h4 className="font-semibold text-sm text-foreground mb-2">{rec.title}</h4>
                <p className="text-sm text-muted-foreground mb-3">{rec.description}</p>
                <p className="text-xs text-slate-600">Basis: {rec.basis}</p>
              </div>
            ))}
          </TabsContent>

          {/* Actions History Tab */}
          <TabsContent value="actions">
            <div className="space-y-4">
              {alert.actions.length === 0 ? (
                <div className="text-center py-8">
                  <p className="text-muted-foreground text-sm">No actions taken yet</p>
                  <p className="text-xs text-muted-foreground mt-2">
                    Select suppliers above to generate RFQs or inquiries
                  </p>
                </div>
              ) : (
                alert.actions.map((action) => (
                  <div
                    key={action.id}
                    className="flex items-start gap-3 p-4 bg-slate-50 rounded-lg border border-border"
                  >
                    <div className="mt-1">
                      {action.status === "completed" ? (
                        <CheckCircle className="w-5 h-5 text-green-600" />
                      ) : action.status === "sent" ? (
                        <Send className="w-5 h-5 text-blue-600" />
                      ) : (
                        <Clock className="w-5 h-5 text-yellow-600" />
                      )}
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-sm text-foreground">
                        {action.type === "rfq"
                          ? "RFQ Sent"
                          : action.type === "inquiry"
                            ? "Inquiry Email Sent"
                            : "Meeting Request Sent"}
                      </p>
                      <p className="text-sm text-muted-foreground">{action.supplierName}</p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {new Date(action.timestamp).toLocaleString()}
                      </p>
                    </div>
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
                ))
              )}
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}
