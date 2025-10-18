"use client"

import { useState, useMemo } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"

const allTradeData = [
  { trade: "TA+", total: 120, below35: 50, between35_45: 40, above45: 30 },
  { trade: "FM", total: 80, below35: 30, between35_45: 30, above45: 20 },
  { trade: "CM", total: 85, below35: 40, between35_45: 35, above45: 20 },
  { trade: "HSK I", total: 60, below35: 20, between35_45: 20, above45: 20 },
  { trade: "HSK II", total: 70, below35: 25, between35_45: 25, above45: 20 },
  { trade: "SK", total: 110, below35: 45, between35_45: 40, above45: 25 },
  { trade: "TMM", total: 85, below35: 35, between35_45: 30, above45: 20 }
]

export function TradeWise() {
  const [tradeFilter, setTradeFilter] = useState("all")
  const [statusFilter, setStatusFilter] = useState("all")
  const [startDate, setStartDate] = useState("")
  const [endDate, setEndDate] = useState("")

  const filteredData = useMemo(() => {
    let filtered = allTradeData

    if (tradeFilter !== "all") {
      filtered = filtered.filter(item => item.trade === tradeFilter)
    }

    if (statusFilter !== "all") {
      // Simulate filtering by employment status - in real app this would come from API
      if (statusFilter === "permanent") {
        filtered = filtered.map(item => ({
          ...item,
          total: Math.floor(item.total * 0.7),
          below35: Math.floor(item.below35 * 0.7),
          between35_45: Math.floor(item.between35_45 * 0.7),
          above45: Math.floor(item.above45 * 0.7)
        }))
      } else if (statusFilter === "contract") {
        filtered = filtered.map(item => ({
          ...item,
          total: Math.floor(item.total * 0.2),
          below35: Math.floor(item.below35 * 0.2),
          between35_45: Math.floor(item.between35_45 * 0.2),
          above45: Math.floor(item.above45 * 0.2)
        }))
      } else if (statusFilter === "temporary") {
        filtered = filtered.map(item => ({
          ...item,
          total: Math.floor(item.total * 0.1),
          below35: Math.floor(item.below35 * 0.1),
          between35_45: Math.floor(item.between35_45 * 0.1),
          above45: Math.floor(item.above45 * 0.1)
        }))
      }
    }

    return filtered
  }, [tradeFilter, statusFilter, startDate, endDate])

  return (
    <Card>
      <CardHeader>
        <CardTitle>Trade Wise</CardTitle>
        <div className="flex flex-wrap gap-2 mt-4">
          <Select value={tradeFilter} onValueChange={setTradeFilter}>
            <SelectTrigger className="w-[100px]">
              <SelectValue placeholder="Trade" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Trades</SelectItem>
              <SelectItem value="TA+">TA+</SelectItem>
              <SelectItem value="FM">FM</SelectItem>
              <SelectItem value="CM">CM</SelectItem>
              <SelectItem value="HSK I">HSK I</SelectItem>
              <SelectItem value="HSK II">HSK II</SelectItem>
              <SelectItem value="SK">SK</SelectItem>
              <SelectItem value="TMM">TMM</SelectItem>
            </SelectContent>
          </Select>
          
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-[100px]">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="permanent">Permanent</SelectItem>
              <SelectItem value="contract">Contract</SelectItem>
              <SelectItem value="temporary">Temporary</SelectItem>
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
              <TableHead>Trade</TableHead>
              <TableHead>Total</TableHead>
              <TableHead>Below 35</TableHead>
              <TableHead>35-45</TableHead>
              <TableHead>Above 45</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredData.map((row, index) => (
              <TableRow key={index}>
                <TableCell className="font-medium">{row.trade}</TableCell>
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
