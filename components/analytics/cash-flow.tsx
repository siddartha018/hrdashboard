"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartContainer, ChartLegend, ChartLegendContent, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid } from "recharts";

type CF = { name: string; income: number; expense: number }[];

export function CashFlow({ title, data }: { title: string; data: CF }) {
  return (
    <Card>
      <CardHeader className="pb-2">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-violet-500" />
          <CardTitle className="text-base">{title}</CardTitle>
        </div>
      </CardHeader>
      <CardContent>
        <ChartContainer
          config={{ income: { label: "Income", color: "#a78bfa" }, expense: { label: "Expense", color: "#fda4af" } }}
          className="h-[220px] w-full"
        >
          <AreaChart data={data}>
            <CartesianGrid vertical={false} strokeDasharray="3 3" />
            <XAxis dataKey="name" tickLine={false} axisLine={false} tickMargin={8} tick={{ fontSize: 12, fill: "#6b7280" }} />
            <YAxis tickLine={false} axisLine={false} tick={{ fontSize: 12, fill: "#6b7280" }} tickFormatter={(v)=>`$${(v/1000).toFixed(0)}k`} />
            <Area type="monotone" dataKey="income" stroke="#a78bfa" fill="#a78bfa" fillOpacity={0.25} strokeWidth={2} />
            <Area type="monotone" dataKey="expense" stroke="#fda4af" fill="#fda4af" fillOpacity={0.25} strokeWidth={2} />
            <ChartTooltip content={<ChartTooltipContent />} />
            <ChartLegend content={<ChartLegendContent />} />
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}


