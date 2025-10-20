"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

type Row = { label: string; value: number; aux?: string };

export function TopList({ title, rows, valueLabel }: { title: string; rows: Row[]; valueLabel?: string }) {
  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-base">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-12 px-1 text-xs font-medium text-muted-foreground mb-2">
          <div className="col-span-7">Label</div>
          <div className="col-span-5 text-right">{valueLabel || "Value"}</div>
        </div>
        <Separator className="mb-2" />
        <div className="space-y-2">
          {rows.map((r) => (
            <div key={r.label} className="grid grid-cols-12 items-center rounded-md px-1 py-2 hover:bg-muted/30">
              <div className="col-span-7 text-sm">{r.label}</div>
              <div className="col-span-5 text-right font-mono text-sm">{r.value.toLocaleString()}</div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}


