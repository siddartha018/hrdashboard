"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts"

const yearData = {
  "this-year": [
    { year: "2018", Internal: 35, External: 28 },
    { year: "2019", Internal: 42, External: 31 },
    { year: "2020", Internal: 48, External: 38 },
    { year: "2021", Internal: 55, External: 42 },
    { year: "2022", Internal: 52, External: 39 },
    { year: "2023", Internal: 58, External: 45 }
  ],
  "last-year": [
    { year: "2018", Internal: 33, External: 26 },
    { year: "2019", Internal: 40, External: 29 },
    { year: "2020", Internal: 46, External: 36 },
    { year: "2021", Internal: 53, External: 40 },
    { year: "2022", Internal: 50, External: 37 },
    { year: "2023", Internal: 56, External: 43 }
  ],
  "2022": [
    { year: "2018", Internal: 31, External: 24 },
    { year: "2019", Internal: 38, External: 27 },
    { year: "2020", Internal: 44, External: 34 },
    { year: "2021", Internal: 51, External: 38 },
    { year: "2022", Internal: 48, External: 35 }
  ],
  "2021": [
    { year: "2018", Internal: 28, External: 21 },
    { year: "2019", Internal: 35, External: 24 },
    { year: "2020", Internal: 41, External: 31 },
    { year: "2021", Internal: 48, External: 35 }
  ]
}

export function NDVIndustrialComparison() {
  const [selectedYear, setSelectedYear] = useState("this-year")
  const data = yearData[selectedYear as keyof typeof yearData]

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle>Internal vs External Projects Over Years</CardTitle>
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
              <Bar dataKey="Internal" fill="#8b5cf6" name="Internal" />
              <Bar dataKey="External" fill="#06b6d4" name="External" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}
