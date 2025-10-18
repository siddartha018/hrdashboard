"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts"

const yearData = {
  "this-year": [
    { name: "Research", value: 25.4, color: "#8b5cf6" },
    { name: "Development", value: 45.2, color: "#06b6d4" },
    { name: "Implementation", value: 18.8, color: "#10b981" },
    { name: "Support", value: 7.3, color: "#f59e0b" },
    { name: "Management", value: 3.3, color: "#ef4444" }
  ],
  "last-year": [
    { name: "Research", value: 22.1, color: "#8b5cf6" },
    { name: "Development", value: 48.5, color: "#06b6d4" },
    { name: "Implementation", value: 20.2, color: "#10b981" },
    { name: "Support", value: 6.8, color: "#f59e0b" },
    { name: "Management", value: 2.4, color: "#ef4444" }
  ],
  "2022": [
    { name: "Research", value: 28.3, color: "#8b5cf6" },
    { name: "Development", value: 42.1, color: "#06b6d4" },
    { name: "Implementation", value: 16.7, color: "#10b981" },
    { name: "Support", value: 8.9, color: "#f59e0b" },
    { name: "Management", value: 4.0, color: "#ef4444" }
  ],
  "2021": [
    { name: "Research", value: 30.5, color: "#8b5cf6" },
    { name: "Development", value: 40.2, color: "#06b6d4" },
    { name: "Implementation", value: 15.8, color: "#10b981" },
    { name: "Support", value: 9.2, color: "#f59e0b" },
    { name: "Management", value: 4.3, color: "#ef4444" }
  ]
}

export function NDVSanctionOverview() {
  const [selectedYear, setSelectedYear] = useState("this-year")
  const data = yearData[selectedYear as keyof typeof yearData]

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle>NDV Project Distribution</CardTitle>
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
