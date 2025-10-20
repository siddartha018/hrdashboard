"use client"

import { AccountLikeScaffold } from "@/components/account-like-scaffold";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DonutCard } from "@/components/analytics/donut-card";
import { OverviewBar } from "@/components/analytics/overview-bar";
import { CashFlow } from "@/components/analytics/cash-flow";
import { TopList } from "@/components/analytics/top-list";
import { SummaryCards } from "@/components/summary-cards";

export default function AsdLikePage() {
  const donut = [
    { name: "Category A", value: 320, color: "#a78bfa" },
    { name: "Category B", value: 210, color: "#fda4af" },
    { name: "Category C", value: 160, color: "#60a5fa" },
  ];
  const series = [
    { name: "Jan", a: 5000, b: 3500, c: 1200 },
    { name: "Feb", a: 6200, b: 4100, c: 1300 },
    { name: "Mar", a: 6800, b: 4400, c: 1500 },
    { name: "Apr", a: 7400, b: 4700, c: 1700 },
  ];
  const cf = [
    { name: "Jan", income: 9000, expense: 7000 },
    { name: "Feb", income: 10000, expense: 7600 },
    { name: "Mar", income: 11000, expense: 8200 },
    { name: "Apr", income: 12000, expense: 8800 },
  ];
  const top = [
    { label: "ASD Item 1", value: 220 },
    { label: "ASD Item 2", value: 180 },
    { label: "ASD Item 3", value: 140 },
  ];

  return (
    <AccountLikeScaffold
      header={
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <Card className="md:col-span-2">
            <CardHeader className="pb-2">
              <CardTitle className="text-base">ASD Overview</CardTitle>
            </CardHeader>
            <CardContent>
              <SummaryCards />
            </CardContent>
          </Card>
          <DonutCard title="ASD Mix" data={donut} />
        </div>
      }
      leftColumn={<>
        <OverviewBar title="ASD Overview" series={series} />
        <TopList title="Top ASD Items" rows={top} valueLabel="Count" />
      </>}
      rightColumn={<CashFlow title="ASD Cash Flow" data={cf} />}
    />
  );
}


