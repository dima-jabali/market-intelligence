"use client"

import { useSupplyChainStore } from "@/lib/store"
import { useState } from "react"
import { Search, X } from "lucide-react"
import SupplierScoreCard from "./supplier-score-card"

export default function SupplierSearch() {
  const {
    suppliers,
    searchQuery,
    setSearchQuery,
    categoryFilter,
    countryFilter,
    getFilteredSuppliers,
    setCategoryFilter,
    setCountryFilter,
  } = useSupplyChainStore()
  const [advancedOpen, setAdvancedOpen] = useState(false)

  const categories = Array.from(new Set(suppliers.map((s) => s.category)))
  const countries = Array.from(new Set(suppliers.map((s) => s.country)))

  const filtered = getFilteredSuppliers()

  return (
    <div className="px-6 py-8 max-w-7xl mx-auto">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-foreground mb-2">Supplier Discovery</h2>
        <p className="text-muted-foreground">Advanced search and filtering to find the right suppliers</p>
      </div>

      {/* Search Bar */}
      <div className="bg-white border border-border rounded-lg p-6 mb-6">
        <div className="flex gap-3 mb-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search by supplier name, ID, or category..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-border rounded-lg bg-white text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-3 text-muted-foreground hover:text-foreground"
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </div>
          <button
            onClick={() => setAdvancedOpen(!advancedOpen)}
            className="px-4 py-2 border border-border rounded-lg font-medium text-foreground hover:bg-muted transition-all"
          >
            Advanced
          </button>
        </div>

        {advancedOpen && (
          <div className="pt-4 border-t border-border">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
            </div>
          </div>
        )}

        <p className="text-sm text-muted-foreground mt-4">
          {filtered.length} of {suppliers.length} suppliers match
        </p>
      </div>

      {/* Results */}
      {filtered.length === 0 ? (
        <div className="bg-white border border-border rounded-lg p-12 text-center">
          <Search className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
          <p className="text-lg font-semibold text-foreground mb-2">No suppliers found</p>
          <p className="text-muted-foreground">Try adjusting your search criteria or filters</p>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((supplier) => (
            <div
              key={supplier.id}
              className="bg-white border border-border rounded-lg p-4 hover:border-primary/30 transition-all"
            >
              <SupplierScoreCard supplier={supplier} />
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
