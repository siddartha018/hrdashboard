"use client"

import { useState, useMemo } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"

const allTransferData = [
  { trade: "TA+", total: 30, below35: 15, between35_45: 10, above45: 5 },
  { trade: "HSK II", total: 15, below35: 7, between35_45: 5, above45: 3 },
  { trade: "FM", total: 12, below35: 6, between35_45: 4, above45: 2 }
]

const allRetirementData = [
  { trade: "TA+", total: 25, below35: 5, between35_45: 10, above45: 10 },
  { trade: "FM", total: 20, below35: 2, between35_45: 8, above45: 10 },
  { trade: "HSK I", total: 18, below35: 3, between35_45: 7, above45: 8 }
]

const allResignationData = [
  { trade: "CM", total: 18, below35: 10, between35_45: 5, above45: 3 },
  { trade: "SK", total: 12, below35: 8, between35_45: 3, above45: 1 },
  { trade: "TMM", total: 8, below35: 5, between35_45: 2, above45: 1 }
]

const allDeathData = [
  { trade: "TMM", total: 8, below35: 2, between35_45: 3, above45: 3 },
  { trade: "HSK I", total: 5, below35: 1, between35_45: 2, above45: 2 },
  { trade: "CM", total: 3, below35: 1, between35_45: 1, above45: 1 }
]

export function TransferTabs() {
  const [tradeFilter, setTradeFilter] = useState("all")
  const [statusFilter, setStatusFilter] = useState("all")
  const [startDate, setStartDate] = useState("")
  const [endDate, setEndDate] = useState("")

  const filterData = (data: typeof allTransferData) => {
    let filtered = data

    if (tradeFilter !== "all") {
      if (tradeFilter === "ta") {
        filtered = filtered.filter(item => item.trade.includes("TA+"))
      } else if (tradeFilter === "fm") {
        filtered = filtered.filter(item => item.trade.includes("FM"))
      } else if (tradeFilter === "cm") {
        filtered = filtered.filter(item => item.trade.includes("CM"))
      } else if (tradeFilter === "hsk") {
        filtered = filtered.filter(item => item.trade.includes("HSK"))
      } else if (tradeFilter === "sk") {
        filtered = filtered.filter(item => item.trade.includes("SK"))
      } else if (tradeFilter === "tmm") {
        filtered = filtered.filter(item => item.trade.includes("TMM"))
      }
    }

    if (statusFilter !== "all") {
      // Simulate process status filtering
      if (statusFilter === "initiated") {
        filtered = filtered.map(item => ({
          ...item,
          total: Math.floor(item.total * 0.3),
          below35: Math.floor(item.below35 * 0.3),
          between35_45: Math.floor(item.between35_45 * 0.3),
          above45: Math.floor(item.above45 * 0.3)
        }))
      } else if (statusFilter === "approved") {
        filtered = filtered.map(item => ({
          ...item,
          total: Math.floor(item.total * 0.5),
          below35: Math.floor(item.below35 * 0.5),
          between35_45: Math.floor(item.between35_45 * 0.5),
          above45: Math.floor(item.above45 * 0.5)
        }))
      } else if (statusFilter === "completed") {
        filtered = filtered.map(item => ({
          ...item,
          total: Math.floor(item.total * 0.2),
          below35: Math.floor(item.below35 * 0.2),
          between35_45: Math.floor(item.between35_45 * 0.2),
          above45: Math.floor(item.above45 * 0.2)
        }))
      }
    }

    return filtered
  }

  const transferData = useMemo(() => filterData(allTransferData), [tradeFilter, statusFilter, startDate, endDate])
  const retirementData = useMemo(() => filterData(allRetirementData), [tradeFilter, statusFilter, startDate, endDate])
  const resignationData = useMemo(() => filterData(allResignationData), [tradeFilter, statusFilter, startDate, endDate])
  const deathData = useMemo(() => filterData(allDeathData), [tradeFilter, statusFilter, startDate, endDate])

  return (
    <Card>
      <CardHeader>
        <CardTitle>Transfer Retirement Resignation Death</CardTitle>
        <div className="flex flex-wrap gap-2 mt-4">
          <Select value={tradeFilter} onValueChange={setTradeFilter}>
            <SelectTrigger className="w-[100px]">
              <SelectValue placeholder="Trade" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Trades</SelectItem>
              <SelectItem value="ta">TA+</SelectItem>
              <SelectItem value="fm">FM</SelectItem>
              <SelectItem value="cm">CM</SelectItem>
              <SelectItem value="hsk">HSK</SelectItem>
              <SelectItem value="sk">SK</SelectItem>
              <SelectItem value="tmm">TMM</SelectItem>
            </SelectContent>
          </Select>
          
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-[100px]">
              <SelectValue placeholder="Process" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Process</SelectItem>
              <SelectItem value="initiated">Initiated</SelectItem>
              <SelectItem value="approved">Approved</SelectItem>
              <SelectItem value="completed">Completed</SelectItem>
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
        <Tabs defaultValue="transfer" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="transfer">Transfer</TabsTrigger>
            <TabsTrigger value="retirement">Retirement</TabsTrigger>
            <TabsTrigger value="resignation">Resignation</TabsTrigger>
            <TabsTrigger value="death">Death</TabsTrigger>
          </TabsList>
          
          <TabsContent value="transfer" className="mt-4">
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
                {transferData.map((row, index) => (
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
          </TabsContent>
          
          <TabsContent value="retirement" className="mt-4">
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
                {retirementData.map((row, index) => (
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
          </TabsContent>
          
          <TabsContent value="resignation" className="mt-4">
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
                {resignationData.map((row, index) => (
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
          </TabsContent>
          
          <TabsContent value="death" className="mt-4">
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
                {deathData.map((row, index) => (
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
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}
