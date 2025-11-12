"use client"

import { useSupplyChainStore } from "@/lib/store"
import { useState } from "react"
import { Filter, Download, AlertCircle } from "lucide-react"
import SupplierScoreCard from "./supplier-score-card"

export default function SupplierManagement() {
  const {
    suppliers,
    categoryFilter,
    countryFilter,
    riskFilter,
    getFilteredSuppliers,
    setCategoryFilter,
    setCountryFilter,
    setRiskFilter,
    getRiskAlertsBySupplier,
  } = useSupplyChainStore()
  const [expandedSupplier, setExpandedSupplier] = useState<string | null>(null)

  const categories = Array.from(new Set(suppliers.map((s) => s.category)))
  const countries = Array.from(new Set(suppliers.map((s) => s.country)))
  const risks = ["critical", "high", "medium", "low"]

  const filtered = getFilteredSuppliers()

  return (
    <div className="px-6 py-8 max-w-7xl mx-auto">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-foreground mb-2">Supplier Management</h2>
        <p className="text-muted-foreground">Comprehensive supplier database with scoring and performance tracking</p>
      </div>

      {/* Filters */}
      <div className="bg-white border border-border rounded-lg p-6 mb-6">
        <div className="flex items-center gap-2 mb-4">
          <Filter className="w-5 h-5 text-primary" />
          <h3 className="font-semibold text-foreground">Filters</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="text-sm font-medium text-foreground block mb-2">Category</label>
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="w-full px-3 py-2 border border-border rounded-lg bg-white text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="">All Categories</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-sm font-medium text-foreground block mb-2">Country</label>
            <select
              value={countryFilter}
              onChange={(e) => setCountryFilter(e.target.value)}
              className="w-full px-3 py-2 border border-border rounded-lg bg-white text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="">All Countries</option>
              {countries.map((country) => (
                <option key={country} value={country}>
                  {country}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-sm font-medium text-foreground block mb-2">Risk Level</label>
            <select
              value={riskFilter}
              onChange={(e) => setRiskFilter(e.target.value)}
              className="w-full px-3 py-2 border border-border rounded-lg bg-white text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="">All Risk Levels</option>
              {risks.map((risk) => (
                <option key={risk} value={risk}>
                  {risk.charAt(0).toUpperCase() + risk.slice(1)}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-end gap-2">
            <button className="flex-1 flex items-center justify-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-lg font-medium hover:opacity-90 transition-all">
              <Download className="w-4 h-4" />
              Export
            </button>
          </div>
        </div>

        <p className="text-sm text-muted-foreground mt-4">{filtered.length} suppliers found</p>
      </div>

      {/* Suppliers List */}
      <div className="space-y-4">
        {filtered.map((supplier) => (
          <div key={supplier.id}>
            <div className="bg-white border border-border rounded-lg overflow-hidden hover:border-primary/30 transition-all">
              <div
                onClick={() => setExpandedSupplier(expandedSupplier === supplier.id ? null : supplier.id)}
                className="p-4 cursor-pointer hover:bg-muted"
              >
                <SupplierScoreCard supplier={supplier} />
              </div>

              {expandedSupplier === supplier.id && (
                <div className="border-t border-border p-6 bg-muted">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-semibold text-foreground mb-3">Details</h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">ID</span>
                          <span className="font-medium text-foreground">{supplier.id}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Status</span>
                          <span
                            className={`px-2 py-1 rounded text-xs font-semibold ${
                              supplier.status === "active"
                                ? "bg-success/10 text-success"
                                : supplier.status === "inactive"
                                  ? "bg-destructive/10 text-destructive"
                                  : "bg-warning/10 text-warning"
                            }`}
                          >
                            {supplier.status}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Lead Time</span>
                          <span className="font-medium text-foreground">{supplier.leadTime} days</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Annual Volume</span>
                          <span className="font-medium text-foreground">
                            {(supplier.volume / 1000).toFixed(0)}K units
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Last Audit</span>
                          <span className="font-medium text-foreground">{supplier.lastAuditDate}</span>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h4 className="font-semibold text-foreground mb-3">Certifications & Usage</h4>
                      <div className="mb-4">
                        <p className="text-xs text-muted-foreground mb-2">Certifications</p>
                        <div className="flex flex-wrap gap-2">
                          {supplier.certifications.map((cert) => (
                            <span
                              key={cert}
                              className="px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-medium"
                            >
                              {cert}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground mb-2">Also supplying</p>
                        <div className="flex flex-wrap gap-2">
                          {supplier.competitorUsage.map((comp) => (
                            <span
                              key={comp}
                              className="px-3 py-1 bg-secondary text-foreground rounded-full text-xs font-medium"
                            >
                              {comp}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Risk Alerts */}
                  {getRiskAlertsBySupplier(supplier.id).length > 0 && (
                    <div className="mt-6 pt-6 border-t border-border">
                      <div className="flex items-center gap-2 mb-3">
                        <AlertCircle className="w-5 h-5 text-warning" />
                        <h4 className="font-semibold text-foreground">Active Alerts</h4>
                      </div>
                      <div className="space-y-2">
                        {getRiskAlertsBySupplier(supplier.id).map((alert) => (
                          <div
                            key={alert.id}
                            className="text-sm p-3 bg-white rounded border border-warning/30 text-warning"
                          >
                            {alert.message}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
