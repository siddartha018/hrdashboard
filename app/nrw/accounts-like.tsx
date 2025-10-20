"use client"

import { AccountLikeScaffold } from "@/components/account-like-scaffold";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { NRWSummaryCards } from "@/components/nrw-summary-cards";
import { IndustrialComparison } from "@/components/industrial-comparison";
import { DonutCard } from "@/components/analytics/donut-card";
import { OverviewBar } from "@/components/analytics/overview-bar";
import { CashFlow } from "@/components/analytics/cash-flow";
import { TopList } from "@/components/analytics/top-list";

export default function NrwLikePage() {
  const donut = [
    { name: "Leakage", value: 120, color: "#fca5a5" },
    { name: "Metering", value: 200, color: "#60a5fa" },
    { name: "Theft", value: 90, color: "#86efac" },
  ];
  const series = [
    { name: "Jan", a: 4000, b: 3500, c: 1000 },
    { name: "Feb", a: 5000, b: 3600, c: 1200 },
    { name: "Mar", a: 5200, b: 3800, c: 1300 },
    { name: "Apr", a: 6000, b: 4000, c: 1500 },
  ];
  const cf = [
    { name: "Jan", income: 8000, expense: 7000 },
    { name: "Feb", income: 9000, expense: 7500 },
    { name: "Mar", income: 9500, expense: 7800 },
    { name: "Apr", income: 10000, expense: 8200 },
  ];
  const top = [
    { label: "Zone A", value: 120 },
    { label: "Zone B", value: 95 },
    { label: "Zone C", value: 80 },
  ];
  return (
    <AccountLikeScaffold
      header={
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <Card className="md:col-span-2">
            <CardHeader className="pb-2">
              <CardTitle className="text-base">NRW Overview</CardTitle>
            </CardHeader>
            <CardContent>
              <NRWSummaryCards />
            </CardContent>
          </Card>
          <DonutCard title="Issue Mix" data={donut} />
        </div>
      }
      leftColumn={<>
        <OverviewBar title="NRW Overview" series={series} />
        <TopList title="Top Zones" rows={top} valueLabel="Cases" />
      </>}
      rightColumn={<>
        <CashFlow title="NRW Cash Flow" data={cf} />
        <IndustrialComparison />
      </>}
    />
  );
}


