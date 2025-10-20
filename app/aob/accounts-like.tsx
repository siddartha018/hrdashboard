"use client"

import { AccountLikeScaffold } from "@/components/account-like-scaffold";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AOBSummaryCards } from "@/components/aob-summary-cards";
import { SanctionOverview } from "@/components/sanction-overview";
import { TransferTabs } from "@/components/transfer-tabs";
import { DonutCard } from "@/components/analytics/donut-card";
import { OverviewBar } from "@/components/analytics/overview-bar";
import { CashFlow } from "@/components/analytics/cash-flow";
import { TopList } from "@/components/analytics/top-list";

export default function AobLikePage() {
  const donut = [
    { name: "Salaries", value: 520000, color: "#a78bfa" },
    { name: "Operations", value: 310000, color: "#fda4af" },
    { name: "CapEx", value: 180000, color: "#60a5fa" },
  ];
  const series = [
    { name: "Jan", a: 12000, b: 8000, c: 3000 },
    { name: "Feb", a: 14000, b: 9000, c: 3200 },
    { name: "Mar", a: 13000, b: 8500, c: 3100 },
    { name: "Apr", a: 17000, b: 10000, c: 3500 },
  ];
  const cf = [
    { name: "Jan", income: 18000, expense: 12000 },
    { name: "Feb", income: 21000, expense: 15000 },
    { name: "Mar", income: 20000, expense: 16000 },
    { name: "Apr", income: 24000, expense: 17000 },
  ];
  const topVendors = [
    { label: "Adobe", value: 15995 },
    { label: "AWS", value: 34999 },
    { label: "Fiverr", value: 6400 },
    { label: "GCP", value: 12999 },
  ];
  return (
    <AccountLikeScaffold
      header={
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <Card className="md:col-span-2">
            <CardHeader className="pb-2">
              <CardTitle className="text-base">AOB Overview</CardTitle>
            </CardHeader>
            <CardContent>
              <AOBSummaryCards />
            </CardContent>
          </Card>
          <DonutCard title="Budget Allocation" data={donut} />
        </div>
      }
      leftColumn={
        <>
          <OverviewBar title="Expenditure Overview" series={series} />
          <TopList title="Top Vendors" rows={topVendors} valueLabel="Amount" />
        </>
      }
      rightColumn={
        <>
          <CashFlow title="AOB Cash Flow" data={cf} />
          <SanctionOverview />
        </>
      }
    />
  );
}


