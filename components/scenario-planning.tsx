"use client"

import { useState } from "react"
import type { ScenarioResult } from "@/lib/store"
import { Zap, TrendingUp, Shield, Clock, ZapIcon } from "lucide-react"
import { Legend, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from "recharts"

export default function ScenarioPlanning() {
  const [activeScenario, setActiveScenario] = useState<number>(0)

  const scenarios: ScenarioResult[] = [
    {
      name: "Diversify China Suppliers",
      impactScore: 78,
      riskMitigation: 85,
      costSavings: 12,
      timelineMonths: 6,
      feasibility: 82,
    },
    {
      name: "Expand Vietnam Operations",
      impactScore: 72,
      riskMitigation: 68,
      costSavings: 18,
      timelineMonths: 9,
      feasibility: 75,
    },
    {
      name: "Nearshore to Pakistan",
      impactScore: 65,
      riskMitigation: 72,
      costSavings: 22,
      timelineMonths: 12,
      feasibility: 68,
    },
    {
      name: "Multi-country Strategy",
      impactScore: 88,
      riskMitigation: 92,
      costSavings: 25,
      timelineMonths: 18,
      feasibility: 72,
    },
  ]

  const selected = scenarios[activeScenario]

  const radarData = scenarios.map((s) => ({
    name: s.name,
    impact: s.impactScore,
    risk: s.riskMitigation,
    cost: s.costSavings,
    feasibility: s.feasibility,
  }))

  const radarColors = ["#226db8", "#68c52e", "#30c2a7", "#5040c9"]

  return (
    <div className="px-6 py-8 max-w-7xl mx-auto">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-foreground mb-2">Scenario Planning</h2>
        <p className="text-muted-foreground">What-if analysis for supply chain risk mitigation and optimization</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {/* Scenarios List */}
        <div className="bg-white border border-border rounded-lg p-6">
          <h3 className="text-lg font-semibold text-foreground mb-4">Scenarios</h3>
          <div className="space-y-2">
            {scenarios.map((scenario, idx) => (
              <button
                key={idx}
                onClick={() => setActiveScenario(idx)}
                className={`w-full text-left p-3 rounded-lg border transition-all ${
                  activeScenario === idx
                    ? "bg-primary text-white border-primary"
                    : "bg-muted border-border hover:bg-white hover:border-primary/30"
                }`}
              >
                <p className={`font-semibold text-sm ${activeScenario === idx ? "text-white" : "text-foreground"}`}>
                  {scenario.name}
                </p>
                <p className={`text-xs mt-1 ${activeScenario === idx ? "text-white/80" : "text-muted-foreground"}`}>
                  Impact: {scenario.impactScore}
                </p>
              </button>
            ))}
          </div>
        </div>

        {/* Key Metrics */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-white border border-border rounded-lg p-6">
            <h3 className="text-lg font-semibold text-foreground mb-4">{selected.name}</h3>

            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              <div className="text-center p-3 bg-muted rounded-lg border border-border">
                <ZapIcon className="w-6 h-6 text-primary mx-auto mb-2" />
                <p className="text-2xl font-bold text-primary">{selected.impactScore}</p>
                <p className="text-xs text-muted-foreground mt-1">Impact Score</p>
              </div>

              <div className="text-center p-3 bg-muted rounded-lg border border-border">
                <Shield className="w-6 h-6 text-success mx-auto mb-2" />
                <p className="text-2xl font-bold text-success">{selected.riskMitigation}</p>
                <p className="text-xs text-muted-foreground mt-1">Risk Mitigation</p>
              </div>

              <div className="text-center p-3 bg-muted rounded-lg border border-border">
                <TrendingUp className="w-6 h-6 text-primary mx-auto mb-2" />
                <p className="text-2xl font-bold text-primary">{selected.costSavings}%</p>
                <p className="text-xs text-muted-foreground mt-1">Cost Savings</p>
              </div>

              <div className="text-center p-3 bg-muted rounded-lg border border-border">
                <Clock className="w-6 h-6 text-info mx-auto mb-2" />
                <p className="text-2xl font-bold text-info">{selected.timelineMonths}</p>
                <p className="text-xs text-muted-foreground mt-1">Months</p>
              </div>

              <div className="text-center p-3 bg-muted rounded-lg border border-border">
                <Zap className="w-6 h-6 text-warning mx-auto mb-2" />
                <p className="text-2xl font-bold text-warning">{selected.feasibility}</p>
                <p className="text-xs text-muted-foreground mt-1">Feasibility</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Radar Chart Comparison */}
      <div className="bg-white border border-border rounded-lg p-6 mb-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">Scenarios Comparison</h3>
        <ResponsiveContainer width="100%" height={350}>
          <RadarChart data={radarData}>
            <PolarGrid stroke="#e0e0e0" />
            <PolarAngleAxis dataKey="name" tick={{ fontSize: 11, fill: "#666" }} />
            <PolarRadiusAxis angle={90} domain={[0, 100]} stroke="#ccc" />
            <Radar name="Impact" dataKey="impact" stroke={radarColors[0]} fill={radarColors[0]} fillOpacity={0.15} />
            <Radar
              name="Risk Mitigation"
              dataKey="risk"
              stroke={radarColors[1]}
              fill={radarColors[1]}
              fillOpacity={0.15}
            />
            <Radar
              name="Cost Savings"
              dataKey="cost"
              stroke={radarColors[2]}
              fill={radarColors[2]}
              fillOpacity={0.15}
            />
            <Radar
              name="Feasibility"
              dataKey="feasibility"
              stroke={radarColors[3]}
              fill={radarColors[3]}
              fillOpacity={0.15}
            />
            <Legend wrapperStyle={{ fontSize: 12 }} />
          </RadarChart>
        </ResponsiveContainer>
      </div>

      {/* Implementation Details */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white border border-border rounded-lg p-6">
          <h3 className="text-lg font-bold text-foreground mb-4">Benefits</h3>
          <ul className="space-y-3 text-sm">
            <li className="flex gap-3">
              <span className="text-success font-bold">✓</span>
              <span className="text-foreground">Reduced geographic concentration risk</span>
            </li>
            <li className="flex gap-3">
              <span className="text-success font-bold">✓</span>
              <span className="text-foreground">Improved supply chain resilience</span>
            </li>
            <li className="flex gap-3">
              <span className="text-success font-bold">✓</span>
              <span className="text-foreground">Cost optimization opportunities</span>
            </li>
            <li className="flex gap-3">
              <span className="text-success font-bold">✓</span>
              <span className="text-foreground">Enhanced supplier quality standards</span>
            </li>
            <li className="flex gap-3">
              <span className="text-success font-bold">✓</span>
              <span className="text-foreground">Faster market response capability</span>
            </li>
          </ul>
        </div>

        <div className="bg-white border border-border rounded-lg p-6">
          <h3 className="text-lg font-bold text-foreground mb-4">Implementation Timeline</h3>
          <div className="space-y-3 text-sm">
            <div>
              <p className="font-semibold text-foreground mb-1">Month 1-3</p>
              <p className="text-muted-foreground">Supplier assessment and qualification</p>
            </div>
            <div>
              <p className="font-semibold text-foreground mb-1">Month 4-6</p>
              <p className="text-muted-foreground">Trial orders and performance validation</p>
            </div>
            <div>
              <p className="font-semibold text-foreground mb-1">Month 7-12</p>
              <p className="text-muted-foreground">Gradual volume transition and optimization</p>
            </div>
            <div>
              <p className="font-semibold text-foreground mb-1">Month 12+</p>
              <p className="text-muted-foreground">Ongoing monitoring and continuous improvement</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
