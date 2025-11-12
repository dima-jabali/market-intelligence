"use client"

import type { RecommendedSupplier, AlertAction } from "@/lib/store"
import { useSupplyChainStore } from "@/lib/store"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { useState } from "react"
import { Check, Loader2 } from "lucide-react"

interface WorkflowActionsProps {
  supplier: RecommendedSupplier
  alertId: string
  isNew: boolean
  onClose: () => void
}

export default function WorkflowActions({ supplier, alertId, isNew, onClose }: WorkflowActionsProps) {
  const { addAlertAction } = useSupplyChainStore()
  const [isLoading, setIsLoading] = useState(false)
  const [isComplete, setIsComplete] = useState(false)
  const [formData, setFormData] = useState({
    quantity: "1000 MT",
    quality: "ISO 9001 / BCI",
    delivery: "30 days",
    email: "",
    message: "",
  })

  const handleSubmit = async () => {
    setIsLoading(true)
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500))

    const actionType = isNew ? "inquiry" : "rfq"
    const action: AlertAction = {
      id: `ACT-${Date.now()}`,
      type: actionType,
      supplierId: supplier.id,
      supplierName: supplier.name,
      timestamp: new Date().toISOString(),
      status: "sent",
    }

    addAlertAction(alertId, action)
    setIsLoading(false)
    setIsComplete(true)

    setTimeout(() => {
      onClose()
      setIsComplete(false)
    }, 2000)
  }

  if (isComplete) {
    return (
      <Dialog open={true}>
        <DialogContent className="sm:max-w-[500px]">
          <div className="flex flex-col items-center justify-center py-12">
            <div className="rounded-full bg-green-100 p-3 mb-4">
              <Check className="w-8 h-8 text-green-600" />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2">
              {isNew ? "Inquiry Email Sent" : "RFQ Sent Successfully"}
            </h3>
            <p className="text-sm text-muted-foreground text-center">
              {isNew
                ? `Inquiry message sent to ${supplier.name}. Follow-up scheduled for next week.`
                : `RFQ sent to ${supplier.name} for ${formData.quantity}. Awaiting response.`}
            </p>
          </div>
        </DialogContent>
      </Dialog>
    )
  }

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle>{isNew ? "Send Inquiry Email" : "Generate & Send RFQ"}</DialogTitle>
          <DialogDescription>
            {isNew
              ? `Send partnership inquiry to ${supplier.name} (${supplier.country})`
              : `Create and send Request for Quote to ${supplier.name}`}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          {!isNew ? (
            <>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-xs font-semibold text-foreground">Quantity</Label>
                  <Input
                    value={formData.quantity}
                    onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                    className="text-sm"
                  />
                </div>
                <div>
                  <Label className="text-xs font-semibold text-foreground">Quality Standards</Label>
                  <Input
                    value={formData.quality}
                    onChange={(e) => setFormData({ ...formData, quality: e.target.value })}
                    className="text-sm"
                  />
                </div>
              </div>
              <div>
                <Label className="text-xs font-semibold text-foreground">Target Delivery</Label>
                <Input
                  value={formData.delivery}
                  onChange={(e) => setFormData({ ...formData, delivery: e.target.value })}
                  className="text-sm"
                />
              </div>
            </>
          ) : (
            <>
              <div>
                <Label className="text-xs font-semibold text-foreground">Recipient Email</Label>
                <Input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="contact@supplier.com"
                  className="text-sm"
                />
              </div>
              <div>
                <Label className="text-xs font-semibold text-foreground">Message</Label>
                <Textarea
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder={`Hello ${supplier.name},\n\nWe are interested in exploring a partnership for cotton textile supply...`}
                  className="text-sm min-h-[120px]"
                />
              </div>
              <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg text-xs text-blue-900">
                <p className="font-semibold mb-1">Auto-scheduled Actions:</p>
                <ul className="list-disc list-inside space-y-1">
                  <li>Email invitation with calendar link for intro call</li>
                  <li>Follow-up reminder scheduled for 3 days</li>
                </ul>
              </div>
            </>
          )}
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose} disabled={isLoading}>
            Cancel
          </Button>
          <Button onClick={handleSubmit} disabled={isLoading} className="bg-slate-700 hover:bg-slate-800">
            {isLoading && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
            {isNew ? "Send Inquiry" : "Send RFQ"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
