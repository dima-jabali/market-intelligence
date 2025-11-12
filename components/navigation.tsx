"use client"

import { useSupplyChainStore } from "@/lib/store"
import { BarChart3, MapPin, Search, TrendingUp, Zap } from "lucide-react"

export default function Navigation() {
  const { activeTab, setActiveTab } = useSupplyChainStore()

  const navItems = [
    { id: "dashboard", label: "Dashboard", icon: BarChart3 },
    { id: "suppliers", label: "Suppliers", icon: MapPin },
    { id: "market", label: "Market Intel", icon: TrendingUp },
    { id: "search", label: "Search & Filter", icon: Search },
    { id: "scenarios", label: "Scenarios", icon: Zap },
  ]

  return (
    <nav className="fixed top-0 left-0 right-0 bg-background border-b border-border z-50">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center text-white font-bold text-lg">
            L
          </div>
          <div>
            <h1 className="font-bold text-lg text-foreground">Lidl Intelligence Hub</h1>
            <p className="text-xs text-muted-foreground">Supply Chain Platform</p>
          </div>
        </div>

        <div className="flex gap-1">
          {navItems.map((item) => {
            const Icon = item.icon
            const isActive = activeTab === item.id
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id as any)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  isActive
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}
              >
                <Icon className="w-4 h-4" />
                <span className="hidden sm:inline">{item.label}</span>
              </button>
            )
          })}
        </div>
      </div>
    </nav>
  )
}
