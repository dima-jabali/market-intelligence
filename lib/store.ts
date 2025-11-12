import { create } from "zustand"

// Types
export interface Supplier {
  id: string
  name: string
  country: string
  category: string
  scoreOverall: number
  scoreQuality: number
  scoreReliability: number
  scoreCost: number
  riskLevel: "low" | "medium" | "high" | "critical"
  certifications: string[]
  leadTime: number // days
  volume: number // units per year
  lastAuditDate: string
  status: "active" | "inactive" | "under-review"
  competitorUsage: string[]
  geo: { lat: number; lng: number }
}

export interface MarketTrend {
  id: string
  category: string
  country: string
  growthRate: number
  volume: number
  competitorCount: number
  trend: "rising" | "stable" | "declining"
  lastUpdated: string
}

export interface CompetitorBenchmark {
  name: string
  sourcing: number
  quality: number
  innovation: number
  sustainability: number
  marketShare: number
}

export interface RiskAlert {
  id: string
  supplierId: string
  type: "compliance" | "capacity" | "financial" | "geopolitical" | "quality"
  severity: "low" | "medium" | "high" | "critical"
  message: string
  date: string
}

export interface ScenarioResult {
  name: string
  impactScore: number
  riskMitigation: number
  costSavings: number
  timelineMonths: number
  feasibility: number
}

export interface DataSource {
  id: string
  name: string
  type: "internal" | "external" | "public"
  lastUpdated: string
  recordCount: number
  confidenceScore: number
  description: string
}

export interface SupplierMovement {
  id: string
  supplierId: string
  supplierName: string
  fromCountry: string
  toCountry: string
  date: string
  status: "planned" | "in-progress" | "completed"
  riskLevel: "low" | "high"
}

export interface AlertDataSource {
  id: string
  name: string
  type: "internal" | "external"
  description: string
  lastUpdated: string
}

export interface AffectedSupplier {
  supplierId: string
  supplierName: string
  country: string
  material: string
  tariffImpact?: string
  costImpact: string
  leadTimeImpact: string
  riskLevel: "low" | "medium" | "high"
  certifications: string[]
}

export interface RecommendedSupplier {
  id: string
  name: string
  country: string
  type: "existing" | "new"
  material?: string
  certifications: string[]
  costAdvantage?: string
  leadTime: string
  notes: string
  source?: string
}

export interface AlertAction {
  id: string
  type: "rfq" | "inquiry" | "meeting"
  supplierId: string
  supplierName: string
  timestamp: string
  status: "pending" | "sent" | "completed"
}

export interface StrategicRecommendation {
  title: string
  description: string
  basis: string
}

export interface DetailedAlert {
  id: string
  title: string
  summary: string
  severity: "low" | "medium" | "high" | "critical"
  category: "trade" | "competitor" | "compliance" | "geopolitical"
  triggerType: "external" | "internal" | "external+internal"
  date: string
  dataSources: AlertDataSource[]
  affectedSuppliers: AffectedSupplier[]
  recommendations: {
    existing: RecommendedSupplier[]
    new: RecommendedSupplier[]
    strategic: StrategicRecommendation[]
  }
  actions: AlertAction[]
}

interface SupplyChainStore {
  // Data
  suppliers: Supplier[]
  marketTrends: MarketTrend[]
  competitorBenchmarks: CompetitorBenchmark[]
  riskAlerts: RiskAlert[]
  dataSources: DataSource[]
  supplierMovements: SupplierMovement[]
  detailedAlerts: DetailedAlert[]
  selectedAlertId: string | null

  // Filters
  categoryFilter: string
  countryFilter: string
  riskFilter: string
  searchQuery: string
  activeTab: "dashboard" | "suppliers" | "market" | "search" | "scenarios" | "data-consolidation"

  // Actions
  setSuppliers: (suppliers: Supplier[]) => void
  setMarketTrends: (trends: MarketTrend[]) => void
  setCompetitorBenchmarks: (benchmarks: CompetitorBenchmark[]) => void
  setRiskAlerts: (alerts: RiskAlert[]) => void
  setCategoryFilter: (category: string) => void
  setCountryFilter: (country: string) => void
  setRiskFilter: (risk: string) => void
  setSearchQuery: (query: string) => void
  setActiveTab: (tab: "dashboard" | "suppliers" | "market" | "search" | "scenarios" | "data-consolidation") => void
  setDetailedAlerts: (alerts: DetailedAlert[]) => void
  setSelectedAlertId: (id: string | null) => void
  addAlertAction: (alertId: string, action: AlertAction) => void

  // Computed getters
  getFilteredSuppliers: () => Supplier[]
  getHighRiskSuppliers: () => Supplier[]
  getTopSuppliers: () => Supplier[]
  getRiskAlertsBySupplier: (supplierId: string) => RiskAlert[]
  getDataQualityMetrics: () => { averageConfidence: number; totalRecords: number; lastSync: string }
  getSupplierMovementAlerts: () => SupplierMovement[]
  // Add getters for detailed alerts
  getAlertById: (id: string) => DetailedAlert | undefined
  getCriticalAlerts: () => DetailedAlert[]
}

// Mock Data Generator
const generateMockSuppliers = (): Supplier[] => {
  const countries = ["China", "Vietnam", "Bangladesh", "Pakistan", "Cambodia", "Myanmar"]
  const categories = ["Fashion & Apparel", "Home Textiles", "Sportswear", "Accessories", "Home Goods"]
  const certifications = ["ISO 9001", "ISO 14001", "GOTS", "FairTrade", "BSCI", "SEDEX"]
  const competitors = ["H&M", "Decathlon", "IKEA", "Primark", "Zara", "Fast Retailing"]

  const suppliers: Supplier[] = []
  const names = [
    "Golden Dragon Textiles",
    "Phoenix Manufacturing",
    "Harmony Enterprises",
    "Star Industries",
    "Dynasty Apparel",
    "Horizon Textiles",
    "United Stitching Co",
    "Global Fashion Corp",
    "Premier Quality Makers",
    "Excellence Mills",
    "Trinity Textiles",
    "Summit Industries",
    "Pinnacle Manufacturing",
    "Stellar Fabrics",
    "Quantum Textiles",
    "Vision Industries",
  ]

  for (let i = 0; i < 48; i++) {
    suppliers.push({
      id: `SUP-${String(i + 1).padStart(4, "0")}`,
      name: names[i % names.length],
      country: countries[Math.floor(Math.random() * countries.length)],
      category: categories[Math.floor(Math.random() * categories.length)],
      scoreOverall: Math.floor(Math.random() * 40) + 60,
      scoreQuality: Math.floor(Math.random() * 40) + 60,
      scoreReliability: Math.floor(Math.random() * 40) + 60,
      scoreCost: Math.floor(Math.random() * 40) + 60,
      riskLevel: ["low", "low", "medium", "high", "critical"][Math.floor(Math.random() * 5)] as any,
      certifications: certifications.slice(0, Math.floor(Math.random() * 4) + 1),
      leadTime: Math.floor(Math.random() * 60) + 14,
      volume: Math.floor(Math.random() * 500000) + 50000,
      lastAuditDate: new Date(Date.now() - Math.random() * 90 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
      status: ["active", "active", "active", "inactive", "under-review"][Math.floor(Math.random() * 5)] as any,
      competitorUsage: competitors.slice(0, Math.floor(Math.random() * 3) + 1),
      geo: {
        lat: Math.random() * 40 + 5,
        lng: Math.random() * 60 + 80,
      },
    })
  }

  return suppliers
}

const generateMockMarketTrends = (): MarketTrend[] => {
  const countries = ["China", "Vietnam", "Bangladesh", "Pakistan", "Cambodia", "Myanmar"]
  const categories = ["Fashion & Apparel", "Home Textiles", "Sportswear", "Accessories", "Home Goods"]

  const trends: MarketTrend[] = []
  for (let i = 0; i < 20; i++) {
    trends.push({
      id: `TREND-${String(i + 1).padStart(3, "0")}`,
      category: categories[Math.floor(Math.random() * categories.length)],
      country: countries[Math.floor(Math.random() * countries.length)],
      growthRate: (Math.random() - 0.3) * 30,
      volume: Math.floor(Math.random() * 10000000) + 1000000,
      competitorCount: Math.floor(Math.random() * 50) + 5,
      trend: ["rising", "stable", "declining"][Math.floor(Math.random() * 3)] as any,
      lastUpdated: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
    })
  }

  return trends
}

const generateMockRiskAlerts = (suppliers: Supplier[]): RiskAlert[] => {
  const alerts: RiskAlert[] = []
  const types: RiskAlert["type"][] = ["compliance", "capacity", "financial", "geopolitical", "quality"]
  const severities: RiskAlert["severity"][] = ["low", "medium", "high", "critical"]
  const messages = {
    compliance: "Missing compliance certification",
    capacity: "Capacity constraints detected",
    financial: "Financial health concerns",
    geopolitical: "Geopolitical risk in region",
    quality: "Quality issues reported",
  }

  const selectedSuppliers = suppliers.filter((s) => s.riskLevel !== "low").slice(0, 12)

  selectedSuppliers.forEach((supplier) => {
    const typeIndex = Math.floor(Math.random() * types.length)
    const type = types[typeIndex]
    alerts.push({
      id: `ALERT-${Math.random().toString(36).substr(2, 9)}`,
      supplierId: supplier.id,
      type,
      severity: severities[Math.floor(Math.random() * severities.length)],
      message: messages[type],
      date: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
    })
  })

  return alerts
}

const generateMockCompetitorBenchmarks = (): CompetitorBenchmark[] => [
  { name: "Lidl (Us)", sourcing: 85, quality: 82, innovation: 78, sustainability: 80, marketShare: 12 },
  { name: "H&M", sourcing: 88, quality: 80, innovation: 85, sustainability: 75, marketShare: 18 },
  { name: "Decathlon", sourcing: 82, quality: 84, innovation: 80, sustainability: 82, marketShare: 15 },
  { name: "IKEA", sourcing: 90, quality: 86, innovation: 82, sustainability: 88, marketShare: 22 },
  { name: "Primark", sourcing: 75, quality: 72, innovation: 70, sustainability: 65, marketShare: 10 },
  { name: "Zara", sourcing: 87, quality: 85, innovation: 89, sustainability: 78, marketShare: 16 },
]

const generateMockDataSources = (): DataSource[] => [
  {
    id: "DS-001",
    name: "Lidl Internal Data Lake",
    type: "internal",
    lastUpdated: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
    recordCount: 12500,
    confidenceScore: 98,
    description: "Historical sourcing records and transactions",
  },
  {
    id: "DS-002",
    name: "UN Comtrade Database",
    type: "public",
    lastUpdated: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
    recordCount: 245000,
    confidenceScore: 92,
    description: "International trade flow data",
  },
  {
    id: "DS-003",
    name: "Industry Association Reports",
    type: "external",
    lastUpdated: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
    recordCount: 3200,
    confidenceScore: 85,
    description: "SFC and regional textile associations",
  },
  {
    id: "DS-004",
    name: "News & Media Intelligence",
    type: "external",
    lastUpdated: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
    recordCount: 8500,
    confidenceScore: 78,
    description: "Real-time market and geopolitical signals",
  },
  {
    id: "DS-005",
    name: "Competitor Intelligence Feed",
    type: "external",
    lastUpdated: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString().split("T")[0],
    recordCount: 5600,
    confidenceScore: 88,
    description: "H&M, Decathlon, IKEA, Primark sourcing patterns",
  },
]

const generateMockSupplierMovements = (suppliers: Supplier[]): SupplierMovement[] => {
  const movements: SupplierMovement[] = []
  const countries = ["China", "Vietnam", "Bangladesh", "Pakistan", "Cambodia", "Myanmar"]

  const selectedSuppliers = suppliers.filter((s) => s.riskLevel !== "low").slice(0, 8)

  selectedSuppliers.forEach((supplier, idx) => {
    const fromIdx = Math.floor(Math.random() * countries.length)
    let toIdx = Math.floor(Math.random() * countries.length)
    while (toIdx === fromIdx) toIdx = Math.floor(Math.random() * countries.length)

    movements.push({
      id: `MOV-${String(idx + 1).padStart(3, "0")}`,
      supplierId: supplier.id,
      supplierName: supplier.name,
      fromCountry: countries[fromIdx],
      toCountry: countries[toIdx],
      date: new Date(Date.now() - Math.random() * 90 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
      status: ["planned", "in-progress", "completed"][Math.floor(Math.random() * 3)] as any,
      riskLevel: Math.random() > 0.5 ? "high" : "low",
    })
  })

  return movements
}

const generateDetailedAlerts = (): DetailedAlert[] => [
  {
    id: "DETAILED-ALERT-001",
    title: "External Shock: Tariff Increase on Chinese Cotton Imports",
    summary: "15% tariff imposed on cotton and textile imports from China, effective 1 Jan 2026",
    severity: "critical",
    category: "trade",
    triggerType: "external+internal",
    date: "2025-11-20",
    dataSources: [
      {
        id: "DS-EXT-001",
        name: "Reuters Trade News Feed",
        type: "external",
        description: "Published report on Nov 20 2025 confirming the tariff policy",
        lastUpdated: "2025-11-20",
      },
      {
        id: "DS-EXT-002",
        name: "WTO Tariff Database",
        type: "external",
        description: "Official tariff update notice for HS Code 5201 (cotton)",
        lastUpdated: "2025-11-20",
      },
      {
        id: "DS-INT-001",
        name: "Lidl ERP Procurement Logs",
        type: "internal",
        description: "Flagged cost-increase projections (+12%) for current China-based suppliers",
        lastUpdated: "2025-11-20",
      },
      {
        id: "DS-INT-002",
        name: "Logistics Data Warehouse",
        type: "internal",
        description: "Delay predictions (+7 days avg lead time) due to customs clearance impact",
        lastUpdated: "2025-11-20",
      },
    ],
    affectedSuppliers: [
      {
        supplierId: "SUP-0001",
        supplierName: "Shanghai Cotton Co.",
        country: "China",
        material: "Raw cotton yarn (5201)",
        tariffImpact: "+15%",
        costImpact: "+15% cost",
        leadTimeImpact: "+7 days lead time",
        riskLevel: "high",
        certifications: ["ISO 9001", "Sedex SMETA"],
      },
      {
        supplierId: "SUP-0002",
        supplierName: "Guangzhou Threads Ltd",
        country: "China",
        material: "Knitted fabric rolls (6006)",
        tariffImpact: "+13%",
        costImpact: "+13% cost",
        leadTimeImpact: "+5 days lead time",
        riskLevel: "high",
        certifications: ["BCI Certified"],
      },
      {
        supplierId: "SUP-0003",
        supplierName: "Hangzhou Spindle Textiles",
        country: "China",
        material: "Cotton blend fabrics",
        tariffImpact: "+10%",
        costImpact: "+10% cost",
        leadTimeImpact: "+9 days lead time",
        riskLevel: "medium",
        certifications: ["Oeko-Tex Standard 100"],
      },
    ],
    recommendations: {
      existing: [
        {
          id: "REC-EX-001",
          name: "Kintek Textiles",
          country: "India",
          type: "existing",
          material: "Cotton yarn",
          certifications: ["ISO 9001"],
          costAdvantage: "Within 2% of current",
          leadTime: "20 days",
          notes: "ISO 9001 certified; available capacity +25%",
          source: "Internal Supplier Database + Capacity Planner",
        },
        {
          id: "REC-EX-002",
          name: "Pashupati Fabrics",
          country: "Bangladesh",
          type: "existing",
          material: "Cotton knits",
          certifications: ["BSCI", "GOTS"],
          costAdvantage: "-8%",
          leadTime: "17 days",
          notes: "Cost advantage 8%; proven reliability",
          source: "Internal Performance Dashboard",
        },
      ],
      new: [
        {
          id: "REC-NEW-001",
          name: "VinaCotton",
          country: "Vietnam",
          type: "new",
          material: "Cotton yarn & fabrics",
          certifications: ["ESG Certified", "ISO 9001"],
          costAdvantage: "-10%",
          leadTime: "16 days",
          notes: "ESG certified; 10% lower cost",
          source: "ImportYeti & TradeMap API",
        },
        {
          id: "REC-NEW-002",
          name: "ThaiWeave Textiles",
          country: "Thailand",
          type: "new",
          material: "Cotton blend fabrics",
          certifications: ["Anti-child-labour verified", "ISO 9001"],
          costAdvantage: "-5%",
          leadTime: "14 days",
          notes: "Anti-child-labour verified; tariff-free route to Singapore",
          source: "ASEAN Trade Directory + NGO audit reports",
        },
      ],
      strategic: [
        {
          title: "Warehouse Buffer Strategy",
          description: "Lease warehouse capacity in Ho Chi Minh City to build 2-month buffer stock",
          basis: "Internal logistics data + third-party freight quotes",
        },
        {
          title: "Supply Chain Diversification",
          description: "Shift 30% of cotton sourcing from China to Vietnam/India to mitigate tariff impact",
          basis: "Trade analysis + cost modeling",
        },
      ],
    },
    actions: [],
  },
  {
    id: "DETAILED-ALERT-002",
    title: "Competitor Movement: H&M Shifts Sourcing to Vietnam",
    summary: "H&M announces 20% increase in cotton procurement from Vietnam suppliers for 2026",
    severity: "high",
    category: "competitor",
    triggerType: "external+internal",
    date: "2025-11-19",
    dataSources: [
      {
        id: "DS-EXT-003",
        name: "H&M Group Investor Relations",
        type: "external",
        description: "Statement on supply chain diversification (Nov 2025)",
        lastUpdated: "2025-11-19",
      },
      {
        id: "DS-EXT-004",
        name: "Global Trade Atlas / UN Comtrade",
        type: "external",
        description: "18% YoY increase in Vietnam cotton exports to EU",
        lastUpdated: "2025-11-15",
      },
      {
        id: "DS-INT-003",
        name: "Lidl Category Spend Analysis",
        type: "internal",
        description: "Rising cost pressure in current Bangladesh tier-2 vendors",
        lastUpdated: "2025-11-20",
      },
      {
        id: "DS-INT-004",
        name: "Supplier Benchmark DB",
        type: "internal",
        description: "Comparative profitability margin data shows potential 5% savings if sourcing shifted to Vietnam",
        lastUpdated: "2025-11-18",
      },
    ],
    affectedSuppliers: [
      {
        supplierId: "SUP-0004",
        supplierName: "Pashupati Fabrics",
        country: "Bangladesh",
        material: "Cotton knits (6109)",
        costImpact: "Volume loss risk",
        leadTimeImpact: "Stable 17 days",
        riskLevel: "medium",
        certifications: ["BSCI", "GOTS"],
      },
      {
        supplierId: "SUP-0005",
        supplierName: "Bexim Textile Group",
        country: "Bangladesh",
        material: "Finished garments (6203)",
        costImpact: "+7% over benchmark",
        leadTimeImpact: "19 days",
        riskLevel: "medium",
        certifications: ["ISO 9001"],
      },
      {
        supplierId: "SUP-0006",
        supplierName: "TexTrend Cambodia",
        country: "Cambodia",
        material: "Cotton woven shirts",
        costImpact: "Competitive",
        leadTimeImpact: "18 days",
        riskLevel: "low",
        certifications: ["ISO 9001", "GOTS"],
      },
    ],
    recommendations: {
      existing: [
        {
          id: "REC-EX-003",
          name: "TexTrend Cambodia",
          country: "Cambodia",
          type: "existing",
          material: "Cotton woven products",
          certifications: ["ISO 9001", "GOTS"],
          leadTime: "18 days",
          notes: "Stable relationship; expand volume (+10%)",
          source: "Internal relationship data",
        },
      ],
      new: [
        {
          id: "REC-NEW-003",
          name: "Saigon Cotton",
          country: "Vietnam",
          type: "new",
          material: "Cotton knits & finished garments",
          certifications: ["BCI Certified", "ISO 9001"],
          costAdvantage: "-3%",
          leadTime: "12 days",
          notes: "BCI certified; average lead time 12 days",
          source: "OpenTrade API + industry data",
        },
        {
          id: "REC-NEW-004",
          name: "VietText Co.",
          country: "Vietnam",
          type: "new",
          material: "Cotton textiles",
          certifications: ["ISO 9001", "ESG Reporting"],
          costAdvantage: "-5%",
          leadTime: "15 days",
          notes: "ISO 9001; strong ESG reporting; 5% cost advantage vs Bangladesh",
          source: "External trade database",
        },
      ],
      strategic: [
        {
          title: "Vietnam Sourcing Office",
          description: "Establish small sourcing office in Ho Chi Minh to build local supplier relationships",
          basis: "Internal procurement team proposal",
        },
        {
          title: "Bangladesh Relationship Optimization",
          description: "Negotiate improved terms with Pashupati & Bexim to maintain competitive positioning",
          basis: "Category spend analysis",
        },
      ],
    },
    actions: [],
  },
]

// Create Store
export const useSupplyChainStore = create<SupplyChainStore>((set, get) => {
  const mockSuppliers = generateMockSuppliers()
  const mockMarketTrends = generateMockMarketTrends()
  const mockRiskAlerts = generateMockRiskAlerts(mockSuppliers)
  const mockCompetitors = generateMockCompetitorBenchmarks()
  const mockDataSources = generateMockDataSources()
  const mockMovements = generateMockSupplierMovements(mockSuppliers)
  const mockDetailedAlerts = generateDetailedAlerts()

  return {
    suppliers: mockSuppliers,
    marketTrends: mockMarketTrends,
    competitorBenchmarks: mockCompetitors,
    riskAlerts: mockRiskAlerts,
    dataSources: mockDataSources,
    supplierMovements: mockMovements,
    detailedAlerts: mockDetailedAlerts,
    selectedAlertId: null,

    categoryFilter: "",
    countryFilter: "",
    riskFilter: "",
    searchQuery: "",
    activeTab: "dashboard",

    setSuppliers: (suppliers) => set({ suppliers }),
    setMarketTrends: (marketTrends) => set({ marketTrends }),
    setCompetitorBenchmarks: (competitorBenchmarks) => set({ competitorBenchmarks }),
    setRiskAlerts: (riskAlerts) => set({ riskAlerts }),
    setCategoryFilter: (categoryFilter) => set({ categoryFilter }),
    setCountryFilter: (countryFilter) => set({ countryFilter }),
    setRiskFilter: (riskFilter) => set({ riskFilter }),
    setSearchQuery: (searchQuery) => set({ searchQuery }),
    setActiveTab: (activeTab) => set({ activeTab }),
    setDetailedAlerts: (detailedAlerts) => set({ detailedAlerts }),
    setSelectedAlertId: (selectedAlertId) => set({ selectedAlertId }),

    addAlertAction: (alertId, action) => {
      set((state) => ({
        detailedAlerts: state.detailedAlerts.map((alert) =>
          alert.id === alertId ? { ...alert, actions: [...alert.actions, action] } : alert,
        ),
      }))
    },

    getFilteredSuppliers: () => {
      const { suppliers, categoryFilter, countryFilter, riskFilter, searchQuery } = get()
      return suppliers.filter((s) => {
        const matchesCategory = !categoryFilter || s.category === categoryFilter
        const matchesCountry = !countryFilter || s.country === countryFilter
        const matchesRisk = !riskFilter || s.riskLevel === riskFilter
        const matchesSearch =
          !searchQuery ||
          s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          s.id.toLowerCase().includes(searchQuery.toLowerCase())

        return matchesCategory && matchesCountry && matchesRisk && matchesSearch
      })
    },

    getHighRiskSuppliers: () => {
      const { suppliers } = get()
      return suppliers.filter((s) => s.riskLevel === "high" || s.riskLevel === "critical").slice(0, 8)
    },

    getTopSuppliers: () => {
      const { suppliers } = get()
      return suppliers.sort((a, b) => b.scoreOverall - a.scoreOverall).slice(0, 8)
    },

    getRiskAlertsBySupplier: (supplierId) => {
      const { riskAlerts } = get()
      return riskAlerts.filter((alert) => alert.supplierId === supplierId)
    },

    getDataQualityMetrics: () => {
      const { dataSources } = get()
      const averageConfidence = dataSources.reduce((sum, ds) => sum + ds.confidenceScore, 0) / dataSources.length
      const totalRecords = dataSources.reduce((sum, ds) => sum + ds.recordCount, 0)
      return {
        averageConfidence: Math.round(averageConfidence * 10) / 10,
        totalRecords,
        lastSync: dataSources[0]?.lastUpdated || "N/A",
      }
    },

    getSupplierMovementAlerts: () => {
      const { supplierMovements } = get()
      return supplierMovements.filter((m) => m.riskLevel === "high" || m.status === "planned")
    },
    // Add getters for detailed alerts
    getAlertById: (id) => {
      const { detailedAlerts } = get()
      return detailedAlerts.find((alert) => alert.id === id)
    },

    getCriticalAlerts: () => {
      const { detailedAlerts } = get()
      return detailedAlerts.filter((alert) => alert.severity === "critical" || alert.severity === "high")
    },
  }
})
