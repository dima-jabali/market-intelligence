"use client"

import type { AffectedSupplier } from "@/lib/store"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"

interface AffectedSuppliersTableProps {
  affectedSuppliers: AffectedSupplier[]
}

export default function AffectedSuppliersTable({ affectedSuppliers }: AffectedSuppliersTableProps) {
  const getRiskColor = (risk: string) => {
    switch (risk) {
      case "high":
        return "bg-red-100 text-red-900"
      case "medium":
        return "bg-yellow-100 text-yellow-900"
      case "low":
        return "bg-green-100 text-green-900"
      default:
        return "bg-slate-100 text-slate-900"
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Affected Suppliers & Materials</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Supplier</TableHead>
                <TableHead>Country</TableHead>
                <TableHead>Material</TableHead>
                <TableHead>Cost Impact</TableHead>
                <TableHead>Lead Time Impact</TableHead>
                <TableHead>Risk</TableHead>
                <TableHead>Certifications</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {affectedSuppliers.map((supplier) => (
                <TableRow key={supplier.supplierId}>
                  <TableCell className="font-semibold text-sm">{supplier.supplierName}</TableCell>
                  <TableCell className="text-sm">{supplier.country}</TableCell>
                  <TableCell className="text-sm">{supplier.material}</TableCell>
                  <TableCell className="text-sm font-medium">{supplier.costImpact}</TableCell>
                  <TableCell className="text-sm">{supplier.leadTimeImpact}</TableCell>
                  <TableCell>
                    <Badge className={getRiskColor(supplier.riskLevel)}>
                      {supplier.riskLevel.charAt(0).toUpperCase() + supplier.riskLevel.slice(1)}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-xs">
                    <div className="flex gap-1 flex-wrap">
                      {supplier.certifications.map((cert) => (
                        <Badge key={cert} variant="outline" className="text-xs">
                          {cert}
                        </Badge>
                      ))}
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  )
}
