"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts"

const yearData = {
  "this-year": [
    { year: "2018", Industrial: 42, NonIndustrial: 27 },
    { year: "2019", Industrial: 57, NonIndustrial: 32 },
    { year: "2020", Industrial: 62, NonIndustrial: 47 },
    { year: "2021", Industrial: 72, NonIndustrial: 52 },
    { year: "2022", Industrial: 67, NonIndustrial: 42 },
    { year: "2023", Industrial: 77, NonIndustrial: 57 }
  ],
  "last-year": [
    { year: "2018", Industrial: 40, NonIndustrial: 25 },
    { year: "2019", Industrial: 55, NonIndustrial: 30 },
    { year: "2020", Industrial: 60, NonIndustrial: 45 },
    { year: "2021", Industrial: 70, NonIndustrial: 50 },
    { year: "2022", Industrial: 65, NonIndustrial: 40 },
    { year: "2023", Industrial: 75, NonIndustrial: 55 }
  ],
  "2022": [
    { year: "2018", Industrial: 38, NonIndustrial: 23 },
    { year: "2019", Industrial: 53, NonIndustrial: 28 },
    { year: "2020", Industrial: 58, NonIndustrial: 43 },
    { year: "2021", Industrial: 68, NonIndustrial: 48 },
    { year: "2022", Industrial: 63, NonIndustrial: 38 }
  ],
  "2021": [
    { year: "2018", Industrial: 35, NonIndustrial: 20 },
    { year: "2019", Industrial: 50, NonIndustrial: 25 },
    { year: "2020", Industrial: 55, NonIndustrial: 40 },
    { year: "2021", Industrial: 65, NonIndustrial: 45 }
  ]
}

export function IndustrialComparison() {
  const [selectedYear, setSelectedYear] = useState("this-year")
  const data = yearData[selectedYear as keyof typeof yearData]

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle>Industrial vs Non-Industrial Over Years</CardTitle>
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
        <div className="h-[400px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="year" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="Industrial" fill="#ef4444" name="Industrial" />
              <Bar dataKey="NonIndustrial" fill="#3b82f6" name="NonIndustrial" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}
