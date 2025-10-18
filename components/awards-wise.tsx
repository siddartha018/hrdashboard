"use client"

import { useState, useMemo } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"

const allAwardsData = [
  { awardType: "ASD Cash", total: 12 },
  { awardType: "CNC Cash", total: 8 },
  { awardType: "CNC Commendation", total: 10 },
  { awardType: "CNS Cash", total: 6 },
  { awardType: "CNS Commendation", total: 7 },
  { awardType: "SHRAM Awards", total: 9 }
]

export function AwardsWise() {
  const [typeFilter, setTypeFilter] = useState("all")
  const [categoryFilter, setCategoryFilter] = useState("all")
  const [startDate, setStartDate] = useState("")
  const [endDate, setEndDate] = useState("")

  const filteredData = useMemo(() => {
    let filtered = allAwardsData

    if (typeFilter !== "all") {
      filtered = filtered.filter(item => item.awardType.includes(typeFilter.toUpperCase()))
    }

    if (categoryFilter !== "all") {
      filtered = filtered.filter(item => item.awardType.toLowerCase().includes(categoryFilter))
    }

    return filtered
  }, [typeFilter, categoryFilter, startDate, endDate])

  return (
    <Card>
      <CardHeader>
        <CardTitle>Awards Wise</CardTitle>
        <div className="flex flex-wrap gap-2 mt-4">
          <Select value={typeFilter} onValueChange={setTypeFilter}>
            <SelectTrigger className="w-[100px]">
              <SelectValue placeholder="Award" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Awards</SelectItem>
              <SelectItem value="asd">ASD</SelectItem>
              <SelectItem value="cnc">CNC</SelectItem>
              <SelectItem value="cns">CNS</SelectItem>
              <SelectItem value="shram">SHRAM</SelectItem>
            </SelectContent>
          </Select>
          
          <Select value={categoryFilter} onValueChange={setCategoryFilter}>
            <SelectTrigger className="w-[100px]">
              <SelectValue placeholder="Type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              <SelectItem value="cash">Cash Award</SelectItem>
              <SelectItem value="commendation">Commendation</SelectItem>
            </SelectContent>
          </Select>
          
          <Input 
            type="date" 
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            className="w-[100px] text-xs"
          />
          
          <Input 
            type="date" 
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            className="w-[100px] text-xs"
          />
        </div>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Award Type</TableHead>
              <TableHead>Total</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredData.map((row, index) => (
              <TableRow key={index}>
                <TableCell className="font-medium">{row.awardType}</TableCell>
                <TableCell>{row.total}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
