"use client"

import { AccountLikeScaffold } from "@/components/account-like-scaffold";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SummaryCards } from "@/components/summary-cards";
import { TradeWise } from "@/components/trade-wise";
import { HealthWise } from "@/components/health-wise";
import { DonutCard } from "@/components/analytics/donut-card";
import { CashFlow } from "@/components/analytics/cash-flow";
import { TopList } from "@/components/analytics/top-list";
import { OverviewBar } from "@/components/analytics/overview-bar";

export default function DashboardLikePage() {
  const donut = [
    { name: "Sanction", value: 7000, color: "#a78bfa" },
    { name: "Deficiency", value: 1600, color: "#fda4af" },
    { name: "Active", value: 5400, color: "#60a5fa" },
  ];
  const series = [
    { name: "Jan", a: 8000, b: 6000, c: 2000 },
    { name: "Feb", a: 9000, b: 6500, c: 2300 },
    { name: "Mar", a: 10000, b: 7000, c: 2500 },
    { name: "Apr", a: 11000, b: 7200, c: 2700 },
  ];
  const cf = [
    { name: "Jan", income: 15000, expense: 10000 },
    { name: "Feb", income: 16000, expense: 11000 },
    { name: "Mar", income: 17000, expense: 12000 },
    { name: "Apr", income: 18000, expense: 13000 },
  ];
  const top = [
    { label: "Dept A", value: 340 },
    { label: "Dept B", value: 290 },
    { label: "Dept C", value: 220 },
  ];
  return (
    <AccountLikeScaffold
      header={
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <Card className="md:col-span-2">
            <CardHeader className="pb-2">
              <CardTitle className="text-base">Dashboard Overview</CardTitle>
            </CardHeader>
            <CardContent>
              <SummaryCards />
            </CardContent>
          </Card>
          <DonutCard title="Overall Mix" data={donut} />
        </div>
      }
      leftColumn={
        <>
          <OverviewBar title="Overall Overview" series={series} />
          <TopList title="Top Departments" rows={top} valueLabel="Count" />
          <TradeWise />
          <HealthWise />
        </>
      }
      rightColumn={<CashFlow title="Overall Cash Flow" data={cf} />}
    />
  );
}


