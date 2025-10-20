"use client"

import { AccountLikeScaffold } from "@/components/account-like-scaffold";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { OWCSummaryCards } from "@/components/owc-summary-cards";
import { IndustrialComparison } from "@/components/industrial-comparison";
import { DonutCard } from "@/components/analytics/donut-card";
import { OverviewBar } from "@/components/analytics/overview-bar";
import { CashFlow } from "@/components/analytics/cash-flow";
import { TopList } from "@/components/analytics/top-list";

export default function OwclikePage() {
  const donut = [
    { name: "Subscribed", value: 400, color: "#86efac" },
    { name: "Taxes", value: 250, color: "#fca5a5" },
    { name: "Others", value: 190, color: "#60a5fa" },
  ];
  const series = [
    { name: "Jan", a: 8000, b: 6000, c: 2000 },
    { name: "Feb", a: 9000, b: 7000, c: 2500 },
    { name: "Mar", a: 11000, b: 8000, c: 2600 },
    { name: "Apr", a: 12000, b: 9000, c: 3000 },
  ];
  const cf = [
    { name: "Jan", income: 12000, expense: 8000 },
    { name: "Feb", income: 15000, expense: 11000 },
    { name: "Mar", income: 16000, expense: 12000 },
    { name: "Apr", income: 17000, expense: 12500 },
  ];
  const top = [
    { label: "Water Board A", value: 120 },
    { label: "Water Board B", value: 95 },
    { label: "Water Board C", value: 80 },
  ];
  return (
    <AccountLikeScaffold
      header={
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <Card className="md:col-span-2">
            <CardHeader className="pb-2">
              <CardTitle className="text-base">OWC Overview</CardTitle>
            </CardHeader>
            <CardContent>
              <OWCSummaryCards />
            </CardContent>
          </Card>
          <DonutCard title="Subscription Mix" data={donut} />
        </div>
      }
      leftColumn={<>
        <OverviewBar title="OWC Overview" series={series} />
        <TopList title="Top Boards" rows={top} valueLabel="Units" />
      </>}
      rightColumn={<>
        <CashFlow title="OWC Cash Flow" data={cf} />
        <IndustrialComparison />
      </>}
    />
  );
}


