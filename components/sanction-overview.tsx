"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts"

const yearData = {
  "this-year": [
    { name: "AOB", value: 3.4, color: "#ef4444" },
    { name: "NDV", value: 67.4, color: "#3b82f6" },
    { name: "OWC", value: 13.5, color: "#f97316" },
    { name: "NRW", value: 6.7, color: "#22c55e" },
    { name: "SPV", value: 9.0, color: "#a855f7" }
  ],
  "last-year": [
    { name: "AOB", value: 4.2, color: "#ef4444" },
    { name: "NDV", value: 65.8, color: "#3b82f6" },
    { name: "OWC", value: 15.2, color: "#f97316" },
    { name: "NRW", value: 7.3, color: "#22c55e" },
    { name: "SPV", value: 7.5, color: "#a855f7" }
  ],
  "2022": [
    { name: "AOB", value: 2.8, color: "#ef4444" },
    { name: "NDV", value: 70.1, color: "#3b82f6" },
    { name: "OWC", value: 12.8, color: "#f97316" },
    { name: "NRW", value: 6.2, color: "#22c55e" },
    { name: "SPV", value: 8.1, color: "#a855f7" }
  ],
  "2021": [
    { name: "AOB", value: 3.1, color: "#ef4444" },
    { name: "NDV", value: 68.9, color: "#3b82f6" },
    { name: "OWC", value: 14.2, color: "#f97316" },
    { name: "NRW", value: 5.8, color: "#22c55e" },
    { name: "SPV", value: 8.0, color: "#a855f7" }
  ]
}

export function SanctionOverview() {
  const [selectedYear, setSelectedYear] = useState("this-year")
  const data = yearData[selectedYear as keyof typeof yearData]

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle>Sanction Overview</CardTitle>
        <Select value={selectedYear} onValueChange={setSelectedYear}>
          <SelectTrigger className="w-[140px]">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="this-year">This Year</SelectItem>
            <SelectItem value="last-year">Last Year</SelectItem>
            <SelectItem value="2022">2022</SelectItem>
            <SelectItem value="2021">2021</SelectItem>
          </SelectContent>
        </Select>
      </CardHeader>
      <CardContent>
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={2}
                dataKey="value"
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => `${value}%`} />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-2">
          {data.map((item) => (
            <div key={item.name} className="flex items-center space-x-2">
              <div 
                className="w-3 h-3 rounded-full" 
                style={{ backgroundColor: item.color }}
              />
              <span className="text-sm">
                {item.name}: {item.value}%
              </span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
