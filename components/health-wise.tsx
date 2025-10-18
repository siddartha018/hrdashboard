"use client"

import { useState, useMemo } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"

const allHealthData = [
  { status: "Medical Pending", total: 50, below35: 20, between35_45: 20, above45: 10 },
  { status: "HT", total: 30, below35: 10, between35_45: 10, above45: 10 },
  { status: "DIAB", total: 25, below35: 8, between35_45: 8, above45: 9 },
  { status: "HT + DIAB", total: 15, below35: 5, between35_45: 5, above45: 5 }
]

export function HealthWise() {
  const [statusFilter, setStatusFilter] = useState("all")
  const [conditionFilter, setConditionFilter] = useState("all")
  const [startDate, setStartDate] = useState("")
  const [endDate, setEndDate] = useState("")

  const filteredData = useMemo(() => {
    let filtered = allHealthData

    if (statusFilter !== "all") {
      if (statusFilter === "pending") {
        filtered = filtered.filter(item => item.status === "Medical Pending")
      } else if (statusFilter === "cleared") {
        filtered = filtered.filter(item => item.status !== "Medical Pending" && !item.status.includes("HT") && !item.status.includes("DIAB"))
      } else if (statusFilter === "rejected") {
        filtered = filtered.filter(item => item.status.includes("HT") || item.status.includes("DIAB"))
      }
    }

    if (conditionFilter !== "all") {
      if (conditionFilter === "ht") {
        filtered = filtered.filter(item => item.status.includes("HT") && !item.status.includes("DIAB"))
      } else if (conditionFilter === "diab") {
        filtered = filtered.filter(item => item.status.includes("DIAB") && !item.status.includes("HT"))
      } else if (conditionFilter === "both") {
        filtered = filtered.filter(item => item.status.includes("HT + DIAB"))
      }
    }

    return filtered
  }, [statusFilter, conditionFilter, startDate, endDate])

  return (
    <Card>
      <CardHeader>
        <CardTitle>Health Wise</CardTitle>
        <div className="flex flex-wrap gap-2 mt-4">
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-[100px]">
              <SelectValue placeholder="Medical" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="pending">Pending</SelectItem>
              <SelectItem value="cleared">Cleared</SelectItem>
              <SelectItem value="rejected">Rejected</SelectItem>
            </SelectContent>
          </Select>
          
          <Select value={conditionFilter} onValueChange={setConditionFilter}>
            <SelectTrigger className="w-[100px]">
              <SelectValue placeholder="Condition" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Health</SelectItem>
              <SelectItem value="ht">Hypertension</SelectItem>
              <SelectItem value="diab">Diabetes</SelectItem>
              <SelectItem value="both">HT + Diabetes</SelectItem>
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
              <TableHead>Status</TableHead>
              <TableHead>Total</TableHead>
              <TableHead>Below 35</TableHead>
              <TableHead>35-45</TableHead>
              <TableHead>Above 45</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredData.map((row, index) => (
              <TableRow key={index}>
                <TableCell className="font-medium">{row.status}</TableCell>
                <TableCell>{row.total}</TableCell>
                <TableCell>{row.below35}</TableCell>
                <TableCell>{row.between35_45}</TableCell>
                <TableCell>{row.above45}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
