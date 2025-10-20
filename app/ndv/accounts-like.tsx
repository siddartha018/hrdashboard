"use client"

import { AccountLikeScaffold } from "@/components/account-like-scaffold";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { NDVSummaryCards } from "@/components/ndv-summary-cards";
import { NDVIndustrialComparison } from "@/components/ndv-industrial-comparison";
import { NDVSanctionOverview } from "@/components/ndv-sanction-overview";
import { DonutCard } from "@/components/analytics/donut-card";
import { OverviewBar } from "@/components/analytics/overview-bar";
import { CashFlow } from "@/components/analytics/cash-flow";
import { TopList } from "@/components/analytics/top-list";

export default function NdvLikePage() {
  const donut = [
    { name: "Research", value: 254, color: "#8b5cf6" },
    { name: "Development", value: 452, color: "#06b6d4" },
    { name: "Support", value: 73, color: "#f59e0b" },
  ];
  const series = [
    { name: "Jan", a: 7000, b: 5000, c: 2000 },
    { name: "Feb", a: 9000, b: 6000, c: 2300 },
    { name: "Mar", a: 8500, b: 5800, c: 2200 },
    { name: "Apr", a: 10000, b: 6500, c: 2500 },
  ];
  const cf = [
    { name: "Jan", income: 13000, expense: 9000 },
    { name: "Feb", income: 15000, expense: 11000 },
    { name: "Mar", income: 16000, expense: 12000 },
    { name: "Apr", income: 17000, expense: 12500 },
  ];
  const top = [
    { label: "Vendor X", value: 12000 },
    { label: "Vendor Y", value: 9800 },
    { label: "Vendor Z", value: 7600 },
  ];
  return (
    <AccountLikeScaffold
      header={
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <Card className="md:col-span-2">
            <CardHeader className="pb-2">
              <CardTitle className="text-base">NDV Overview</CardTitle>
            </CardHeader>
            <CardContent>
              <NDVSummaryCards />
            </CardContent>
          </Card>
          <DonutCard title="Project Mix" data={donut} />
        </div>
      }
      leftColumn={<>
        <OverviewBar title="NDV Overview" series={series} />
        <TopList title="Top Vendors" rows={top} valueLabel="Amount" />
      </>}
      rightColumn={<>
        <CashFlow title="NDV Cash Flow" data={cf} />
        <NDVSanctionOverview />
        <NDVIndustrialComparison />
      </>}
    />
  );
}


