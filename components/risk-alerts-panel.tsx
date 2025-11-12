"use client";

import type { RiskAlert } from "@/lib/store";
import { useRouter } from "next/navigation";
import { useSupplyChainStore } from "@/lib/store";
import { AlertTriangle, AlertCircle, Info, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface RiskAlertsPanelProps {
	alerts: RiskAlert[];
}

export default function RiskAlertsPanel({ alerts }: RiskAlertsPanelProps) {
	const router = useRouter();
	const { getCriticalAlerts } = useSupplyChainStore();

	const criticalDetailedAlerts = getCriticalAlerts();
	const displayAlerts = criticalDetailedAlerts.slice(0, 2);

	const getSeverityColor = (severity: string) => {
		switch (severity) {
			case "critical":
				return "bg-destructive/10 border-destructive/30 text-destructive";
			case "high":
				return "bg-orange-100 border-orange-300 text-orange-900";
			case "medium":
				return "bg-yellow-100 border-yellow-300 text-yellow-900";
			default:
				return "bg-blue-100 border-blue-300 text-blue-900";
		}
	};

	const getSeverityIcon = (severity: string) => {
		switch (severity) {
			case "critical":
			case "high":
				return <AlertTriangle className="w-4 h-4" />;
			case "medium":
				return <AlertCircle className="w-4 h-4" />;
			default:
				return <Info className="w-4 h-4" />;
		}
	};

	return (
		<div className="bg-white border border-border rounded-lg p-6">
			<h3 className="text-lg font-bold text-foreground mb-4">
				Critical Alerts
			</h3>

			<div className="space-y-3">
				{displayAlerts.length === 0 ? (
					<p className="text-sm text-muted-foreground py-8 text-center">
						No active alerts
					</p>
				) : (
					displayAlerts.map((alert) => (
						<Button
							key={alert.id}
							variant="ghost"
							className={`w-full justify-start p-4 h-auto border rounded-lg hover:bg-slate-50 text-left ${getSeverityColor(alert.severity)}`}
							onClick={() => router.push(`/alert/${alert.id}`)}
						>
							<div className="flex gap-3 w-full max-w-full overflow-hidden whitespace-pre-wrap">
								<div className="flex-shrink-0 mt-0.5">
									{getSeverityIcon(alert.severity)}
								</div>

								<div className="flex-1 text-left">
									<p className="text-sm font-semibold">{alert.title}</p>

									<p className="text-xs opacity-75 mt-1 line-clamp-2">
										{alert.summary}
									</p>
								</div>

								<ChevronRight className="w-4 h-4 flex-shrink-0 mt-1 opacity-50" />
							</div>
						</Button>
					))
				)}
			</div>
		</div>
	);
}
