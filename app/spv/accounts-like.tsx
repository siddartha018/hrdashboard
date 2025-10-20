"use client"

import { AccountLikeScaffold } from "@/components/account-like-scaffold";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SPVSummaryCards } from "@/components/spv-summary-cards";
import { IndustrialComparison } from "@/components/industrial-comparison";
import { DonutCard } from "@/components/analytics/donut-card";
import { OverviewBar } from "@/components/analytics/overview-bar";
import { CashFlow } from "@/components/analytics/cash-flow";
import { TopList } from "@/components/analytics/top-list";

export default function SpvLikePage() {
  const donut = [
    { name: "Contracts", value: 210, color: "#a78bfa" },
    { name: "Invoices", value: 140, color: "#fda4af" },
    { name: "Others", value: 75, color: "#60a5fa" },
  ];
  const series = [
    { name: "Jan", a: 6000, b: 4200, c: 1500 },
    { name: "Feb", a: 8000, b: 5000, c: 1700 },
    { name: "Mar", a: 9000, b: 5200, c: 1800 },
    { name: "Apr", a: 10000, b: 6000, c: 2000 },
  ];
  const cf = [
    { name: "Jan", income: 11000, expense: 8000 },
    { name: "Feb", income: 12000, expense: 9000 },
    { name: "Mar", income: 14000, expense: 10000 },
    { name: "Apr", income: 15000, expense: 11000 },
  ];
  const top = [
    { label: "Contractor A", value: 34000 },
    { label: "Contractor B", value: 28000 },
    { label: "Contractor C", value: 21000 },
  ];
  return (
    <AccountLikeScaffold
      header={
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <Card className="md:col-span-2">
            <CardHeader className="pb-2">
              <CardTitle className="text-base">SPV Overview</CardTitle>
            </CardHeader>
            <CardContent>
              <SPVSummaryCards />
            </CardContent>
          </Card>
          <DonutCard title="Documents Mix" data={donut} />
        </div>
      }
      leftColumn={<>
        <OverviewBar title="SPV Overview" series={series} />
        <TopList title="Top Contractors" rows={top} valueLabel="Amount" />
      </>}
      rightColumn={<>
        <CashFlow title="SPV Cash Flow" data={cf} />
        <IndustrialComparison />
      </>}
    />
  );
}


