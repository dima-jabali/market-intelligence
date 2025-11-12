"use client"

import { useSupplyChainStore } from "@/lib/store"
import { useParams, useRouter } from "next/navigation"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import AlertDetailHeader from "@/components/alert-detail-header"
import DataSourcesPanel from "@/components/data-sources-panel"
import AffectedSuppliersTable from "@/components/affected-suppliers-table"
import RecommendationsSection from "@/components/recommendations-section"
import AuditTrailPanel from "@/components/audit-trail-panel"

export default function AlertDetailPage() {
  const params = useParams()
  const router = useRouter()
  const { getAlertById } = useSupplyChainStore()

  const alertId = params.id as string
  const alert = getAlertById(alertId)

  if (!alert) {
    return (
      <div className="px-6 py-8 max-w-7xl mx-auto">
        <Button variant="ghost" onClick={() => router.back()} className="mb-6">
          <ArrowLeft className="w-4 h-4 mr-2" /> Back
        </Button>
        <div className="text-center py-12">
          <p className="text-muted-foreground text-lg">Alert not found</p>
        </div>
      </div>
    )
  }

  return (
    <div className="px-6 py-8 max-w-7xl mx-auto">
      {/* Back Button */}
      <Button variant="ghost" onClick={() => router.back()} className="mb-6">
        <ArrowLeft className="w-4 h-4 mr-2" /> Back to Dashboard
      </Button>

      {/* Alert Header */}
      <AlertDetailHeader alert={alert} />

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-8">
        {/* Left Column - Sources and Affected */}
        <div className="lg:col-span-2 space-y-6">
          {/* Data Sources */}
          <DataSourcesPanel dataSources={alert.dataSources} />

          {/* Affected Suppliers */}
          <AffectedSuppliersTable affectedSuppliers={alert.affectedSuppliers} />
        </div>

        {/* Right Column - Audit Trail */}
        <AuditTrailPanel actions={alert.actions} alertId={alert.id} />
      </div>

      {/* Recommendations Section */}
      <div className="mt-8">
        <RecommendationsSection alert={alert} />
      </div>
    </div>
  )
}
