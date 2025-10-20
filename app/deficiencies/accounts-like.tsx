"use client"

import { AccountLikeScaffold } from "@/components/account-like-scaffold";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// Removed DeficienciesLayout (had sidebar) to fit Accounts-style layout
import { DonutCard } from "@/components/analytics/donut-card";
import { OverviewBar } from "@/components/analytics/overview-bar";
import { CashFlow } from "@/components/analytics/cash-flow";
import { TopList } from "@/components/analytics/top-list";
import { SummaryCards } from "@/components/summary-cards";

export default function DeficienciesLikePage() {
  const donut = [
    { name: "Critical", value: 45, color: "#ef4444" },
    { name: "Major", value: 120, color: "#f59e0b" },
    { name: "Minor", value: 220, color: "#86efac" },
  ];
  const series = [
    { name: "Jan", a: 1200, b: 900, c: 300 },
    { name: "Feb", a: 1600, b: 1100, c: 400 },
    { name: "Mar", a: 1400, b: 1000, c: 350 },
    { name: "Apr", a: 1700, b: 1200, c: 450 },
  ];
  const cf = [
    { name: "Jan", income: 3000, expense: 2500 },
    { name: "Feb", income: 3500, expense: 2600 },
    { name: "Mar", income: 3700, expense: 2800 },
    { name: "Apr", income: 4000, expense: 3000 },
  ];
  const top = [
    { label: "Dept A", value: 80 },
    { label: "Dept B", value: 65 },
    { label: "Dept C", value: 50 },
  ];
  const openItems = [
    { label: "Open Critical", value: 18 },
    { label: "Open Major", value: 42 },
    { label: "Open Minor", value: 71 },
  ];
  return (
    <AccountLikeScaffold
      header={
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <Card className="md:col-span-2">
            <CardHeader className="pb-2">
              <CardTitle className="text-base">Deficiencies Overview</CardTitle>
            </CardHeader>
            <CardContent>
              <SummaryCards />
            </CardContent>
          </Card>
          <DonutCard title="Severity Mix" data={donut} />
        </div>
      }
      leftColumn={<>
        <OverviewBar title="Deficiencies Trend" series={series} />
        <TopList title="Top Departments" rows={top} valueLabel="Issues" />
      </>}
      rightColumn={<>
        <CashFlow title="Deficiency Spend" data={cf} />
        <TopList title="Open Items" rows={openItems} valueLabel="Count" />
      </>}
    />
  );
}


