"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useState } from "react";
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid } from "recharts";

type SeriesPoint = { name: string } & Record<string, number | string>;
type SeriesData = SeriesPoint[];

export function OverviewBar({ title, series }: { title: string; series: SeriesData }) {
  const [metric, setMetric] = useState<"a" | "b" | "c">("a");
  const metricMap: Record<string, string> = { a: "a", b: "b", c: "c" };

  return (
    <Card>
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-violet-500" />
            <CardTitle className="text-base">{title}</CardTitle>
          </div>
          <Tabs value={metric}>
            <TabsList>
              <TabsTrigger value="a" onClick={() => setMetric("a")}>A</TabsTrigger>
              <TabsTrigger value="b" onClick={() => setMetric("b")}>B</TabsTrigger>
              <TabsTrigger value="c" onClick={() => setMetric("c")}>C</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
      </CardHeader>
      <CardContent>
        <ChartContainer config={{ [metric]: { label: metric.toUpperCase(), color: "#a78bfa" } }} className="h-[260px] w-full">
          <BarChart data={series}>
            <CartesianGrid vertical={false} strokeDasharray="3 3" />
            <XAxis dataKey="name" tickLine={false} axisLine={false} tickMargin={8} tick={{ fontSize: 12, fill: "#6b7280" }} />
            <YAxis tickLine={false} axisLine={false} tick={{ fontSize: 12, fill: "#6b7280" }} tickFormatter={(v)=>`$${(v/1000).toFixed(0)}k`} domain={[-20000,20000]} />
            <Bar dataKey={metricMap[metric]} radius={[8,8,0,0]} fill="#a78bfa" />
            <ChartTooltip content={<ChartTooltipContent />} />
            <ChartLegend content={<ChartLegendContent />} />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}


