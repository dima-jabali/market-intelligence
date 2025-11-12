"use client"

import { useSupplyChainStore } from "@/lib/store"
import Navigation from "@/components/navigation"
import Dashboard from "@/components/dashboard"
import SupplierManagement from "@/components/supplier-management"
import MarketIntelligence from "@/components/market-intelligence"
import SupplierSearch from "@/components/supplier-search"
import ScenarioPlanning from "@/components/scenario-planning"

export default function Home() {
  const { activeTab } = useSupplyChainStore()

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="pt-16">
        {activeTab === "dashboard" && <Dashboard />}
        {activeTab === "suppliers" && <SupplierManagement />}
        {activeTab === "market" && <MarketIntelligence />}
        {activeTab === "search" && <SupplierSearch />}
        {activeTab === "scenarios" && <ScenarioPlanning />}
      </main>
    </div>
  )
}
