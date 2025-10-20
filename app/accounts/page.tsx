"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
//import { Checkbox } from "@/components/ui/checkbox";
import { AccountsNavbar } from "@/components/accounts-navbar";
import { useMemo, useState } from "react";
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import {
  Bar,
  BarChart,
  CartesianGrid,
  XAxis,
  YAxis,
  Area,
  AreaChart,
  Pie,
  PieChart,
  Cell,
} from "recharts";

const balance = 243244;

//const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"] as const;

const spendingChartData = [
  { name: "Jan", income: 8000, expense: 5200, savings: 1200 },
  { name: "Feb", income: 12000, expense: 8100, savings: 2000 },
  { name: "Mar", income: 11000, expense: 7400, savings: 1800 },
  { name: "Apr", income: 14056, expense: 9000, savings: 2400 },
  { name: "May", income: 9000, expense: 6700, savings: 1100 },
  { name: "Jun", income: 12500, expense: 8000, savings: 2100 },
  { name: "Jul", income: 13500, expense: 9200, savings: 2200 },
  { name: "Aug", income: 11800, expense: 7800, savings: 1900 },
  { name: "Sep", income: 9500, expense: 6900, savings: 1300 },
];

const donutData = [
  { name: "Subscribed (40.1%)", value: 500000, color: "#86efac" },
  { name: "Taxes (25%)", value: 1000000, color: "#fca5a5" },
  { name: "Taxes (6.1%)", value: 345000, color: "#a78bfa" },
  { name: "Others (19.2%)", value: 234098, color: "#60a5fa" },
];

const cards = [
  { brand: "Visa", name: "Rainer Yaeger", last4: "3456" },
  { brand: "MasterCard", name: "Mikasa Ackerman", last4: "3456" },
  { brand: "MasterCard", name: "Mikasa Ackerman", last4: "3456" },
];

// Additional demo data
const cashflowData = [
  { name: "Jan", income: 8_000, expense: 5_200 },
  { name: "Feb", income: 12_000, expense: 8_100 },
  { name: "Mar", income: 11_000, expense: 7_400 },
  { name: "Apr", income: 14_056, expense: 9_000 },
  { name: "May", income: 9_000, expense: 6_700 },
  { name: "Jun", income: 12_500, expense: 8_000 },
  { name: "Jul", income: 13_500, expense: 9_200 },
  { name: "Aug", income: 11_800, expense: 7_800 },
  { name: "Sep", income: 9_500, expense: 6_900 },
];

const topMerchants: { vendor: string; count: number; total: number }[] = [
  { vendor: "Adobe", count: 5, total: 159.95 },
  { vendor: "Fiverr", count: 2, total: 64.0 },
  { vendor: "Apple iCloud", count: 6, total: 23.94 },
  { vendor: "Upwork", count: 1, total: 1800 },
  { vendor: "Dribbble", count: 3, total: 45.0 },
];

type Tx = { name: string; date: string; amount: number; status: "success"|"pending"|"completed"; type: "income"|"subscription"|"purchase" };
const transactions: Tx[] = [
  { name: "Fiver International", date: "October 20 , 2022", amount: -32, status: "success", type: "income" },
  { name: "Adobe Collection", date: "October 20 , 2022", amount: -32, status: "pending", type: "subscription" },
  { name: "Dribbble Pro", date: "September 19 , 2022", amount: -15, status: "success", type: "purchase" },
  { name: "Upwork", date: "August 18 , 2022", amount: 1800, status: "completed", type: "income" },
  { name: "Spotify", date: "July 02 , 2022", amount: -9.99, status: "completed", type: "subscription" },
  { name: "Github Sponsors", date: "June 10 , 2022", amount: -5, status: "success", type: "subscription" },
];

export default function AccountsPage() {
  const [metric, setMetric] = useState<"income"|"expense"|"savings">("income");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [typeFilter, setTypeFilter] = useState("all");
  const [monthFilter, setMonthFilter] = useState("all");

  const filteredTransactions = useMemo(() => {
    return transactions.filter((t) => {
      const monthMatch = (t.date.split(" ")[0] || "").slice(0,3).toLowerCase();
      const matchesSearch = t.name.toLowerCase().includes(search.toLowerCase());
      const matchesStatus = statusFilter === "all" || t.status === statusFilter;
      const matchesType = typeFilter === "all" || t.type === typeFilter;
      const matchesMonth = monthFilter === "all" || monthMatch === monthFilter;
      return matchesSearch && matchesStatus && matchesType && matchesMonth;
    });
  }, [search, statusFilter, typeFilter, monthFilter]);

  return (
    <div className="w-full">
      <AccountsNavbar />
      <div className="mx-auto w-full max-w-[1440px] px-5 py-6 md:px-8 md:py-8 lg:px-10 lg:py-10">
      {/* Top header row */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        <Card className="md:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <div>
              <p className="text-sm text-muted-foreground">My Balance</p>
              <CardTitle className="text-3xl font-bold tracking-tight">
                ${balance.toLocaleString()}
              </CardTitle>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-xs text-green-600 font-medium">+12.5%</span>
                <span className="text-xs text-muted-foreground">from last month</span>
              </div>
            </div>
            <div className="flex gap-2">
              <Button size="sm" className="bg-violet-600 text-white hover:bg-violet-700">Transfer</Button>
              <Button size="sm" variant="outline" className="border-violet-200 text-violet-700 hover:bg-violet-50">Receive</Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <p className="text-sm text-muted-foreground">Spending Limit</p>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-orange-600 font-medium">67% used</span>
                  <Button variant="ghost" size="sm" className="h-auto p-1 text-xs text-muted-foreground hover:text-violet-600">
                    <span className="mr-1">✏️</span>
                    Edit
                  </Button>
                </div>
              </div>
              <div className="h-8 w-full rounded-md bg-muted relative overflow-hidden">
                <div className="h-full w-2/3 rounded-l-md bg-gradient-to-r from-violet-200 to-violet-300" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-xs font-medium text-violet-700">$16,216 / $24,000</span>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div className="text-center">
                  <div className="h-5 rounded bg-gradient-to-r from-green-100 to-green-200 mb-1" />
                  <p className="text-xs text-green-600 font-medium">Income</p>
                </div>
                <div className="text-center">
                  <div className="h-5 rounded bg-gradient-to-r from-red-100 to-red-200 mb-1" />
                  <p className="text-xs text-red-600 font-medium">Expenses</p>
                </div>
                <div className="text-center">
                  <div className="h-5 rounded bg-gradient-to-r from-blue-100 to-blue-200 mb-1" />
                  <p className="text-xs text-blue-600 font-medium">Savings</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-0">
            <CardTitle className="text-base">100% Data Recorded</CardTitle>
          </CardHeader>
          <CardContent className="pt-4">
            <div className="grid grid-cols-1 items-center gap-4 sm:grid-cols-2">
              <div className="relative">
                <ChartContainer
                  config={{ value: { label: "Value", color: "hsl(var(--primary))" } }}
                  className="aspect-square"
                >
                  <PieChart>
                    <Pie data={donutData} dataKey="value" nameKey="name" innerRadius={60} outerRadius={80} strokeWidth={0}>
                      {donutData.map((d, i) => (
                        <Cell key={i} fill={d.color} />
                      ))}
                    </Pie>
                    <ChartTooltip content={<ChartTooltipContent hideLabel />} />
                  </PieChart>
                </ChartContainer>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-lg font-bold text-foreground">100%</div>
                    <div className="text-xs text-muted-foreground">Data Recorded</div>
                  </div>
                </div>
              </div>
              <div className="space-y-2">
                {donutData.map((d) => (
                  <div key={d.name} className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <span className="h-3 w-3 rounded-sm" style={{ backgroundColor: d.color }} />
                      <span className="text-muted-foreground">{d.name}</span>
                    </div>
                    <span className="font-medium">${(d.value).toLocaleString()}</span>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Middle charts and cards */}
      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Left stack: Account Overview + Recent Transactions */}
        <div className="space-y-6 lg:col-span-2">
        <Card>
              <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-violet-500" />
                <CardTitle className="text-base">Account Overview</CardTitle>
              </div>
              <Tabs value={metric}>
                <TabsList>
                  <TabsTrigger value="income" onClick={() => setMetric("income")}>Income</TabsTrigger>
                  <TabsTrigger value="expense" onClick={() => setMetric("expense")}>Expense</TabsTrigger>
                  <TabsTrigger value="savings" onClick={() => setMetric("savings")}>Savings</TabsTrigger>
                </TabsList>
              </Tabs>
            </div>
          </CardHeader>
          <CardContent>
            <div className="relative">
              <ChartContainer
                config={{ [metric]: { label: metric[0].toUpperCase()+metric.slice(1), color: "#a78bfa" } }}
                className="h-[260px] w-full"
              >
                <BarChart data={spendingChartData}>
                  <CartesianGrid vertical={false} strokeDasharray="3 3" />
                  <XAxis 
                    dataKey="name" 
                    tickLine={false} 
                    axisLine={false} 
                    tickMargin={8}
                    tick={{ fontSize: 12, fill: "#6b7280" }}
                  />
                  <YAxis 
                    tickLine={false} 
                    axisLine={false}
                    tick={{ fontSize: 12, fill: "#6b7280" }}
                    tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`}
                    domain={[-20000, 20000]}
                  />
                  <Bar dataKey={metric} radius={[8, 8, 0, 0]} fill="#a78bfa" />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <ChartLegend content={<ChartLegendContent />} />
                </BarChart>
              </ChartContainer>
              <div className="pointer-events-none absolute left-9 top-19  -translate-y-1/2">
                <span className="rounded-full bg-violet-600 px-2 py-1 text-[10px] font-medium text-white shadow-sm">Avg</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Transactions table */}
        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base">Recent Transactions</CardTitle>
              <div className="flex items-center gap-2">
                <Input 
                  placeholder="Search name" 
                  value={search} 
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-32 h-8 text-xs"
                />
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-24 h-8 text-xs">
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="success">Success</SelectItem>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="completed">Completed</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={typeFilter} onValueChange={setTypeFilter}>
                  <SelectTrigger className="w-20 h-8 text-xs">
                    <SelectValue placeholder="Type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Types</SelectItem>
                    <SelectItem value="income">Income</SelectItem>
                    <SelectItem value="subscription">Subscription</SelectItem>
                    <SelectItem value="purchase">Purchase</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={monthFilter} onValueChange={setMonthFilter}>
                  <SelectTrigger className="w-24 h-8 text-xs">
                    <SelectValue placeholder="Month" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Months</SelectItem>
                    <SelectItem value="jan">Jan</SelectItem>
                    <SelectItem value="feb">Feb</SelectItem>
                    <SelectItem value="mar">Mar</SelectItem>
                    <SelectItem value="apr">Apr</SelectItem>
                    <SelectItem value="may">May</SelectItem>
                    <SelectItem value="jun">Jun</SelectItem>
                    <SelectItem value="jul">Jul</SelectItem>
                    <SelectItem value="aug">Aug</SelectItem>
                    <SelectItem value="sep">Sep</SelectItem>
                    <SelectItem value="oct">Oct</SelectItem>
                    <SelectItem value="nov">Nov</SelectItem>
                    <SelectItem value="dec">Dec</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="grid grid-cols-12 px-1 text-xs font-medium text-muted-foreground mb-3">
              <div className="col-span-5 flex items-center gap-1">
                Name
                <span className="text-[10px]">↕️</span>
              </div>
              <div className="col-span-3 flex items-center gap-1">
                Date & Time
                <span className="text-[10px]">↕️</span>
              </div>
              <div className="col-span-2 flex items-center gap-1">
                Transaction
                <span className="text-[10px]">↕️</span>
              </div>
              <div className="col-span-1 flex items-center gap-1">
                Status
                <span className="text-[10px]">↕️</span>
              </div>
              <div className="col-span-1 text-right flex items-center justify-end gap-1">
                Action
                <span className="text-[10px]">↕️</span>
              </div>
            </div>
            <Separator className="mb-3" />
            <div className="space-y-2">
              {filteredTransactions.map((t, i) => (
                <div key={i} className="grid grid-cols-12 items-center gap-2 py-2 hover:bg-muted/30 rounded-md px-1">
                  <div className="col-span-5 flex items-center gap-3">
                    <Avatar className="h-8 w-8">
                      <AvatarFallback className="text-[10px]">{t.name.slice(0,2).toUpperCase()}</AvatarFallback>
                    </Avatar>
                    <div className="font-medium text-sm">{t.name}</div>
                  </div>
                  <div className="col-span-3 text-sm text-muted-foreground">{t.date}</div>
                  <div className="col-span-2 font-mono text-sm tabular-nums">{t.amount < 0 ? `-$${Math.abs(t.amount).toFixed(2)}` : `$${t.amount.toFixed(2)}`}</div>
                  <div className="col-span-1">
                    <Badge variant="secondary" className="text-xs">{t.status[0].toUpperCase()+t.status.slice(1)}</Badge>
                  </div>
                  <div className="col-span-1 text-right text-muted-foreground">•••</div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
        </div>

        {/* Right column: Cards */}
        <div className="space-y-6">
          <Card>
            <CardHeader className="flex-row items-center justify-between pb-3">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-violet-500" />
                <CardTitle className="text-base">My Cards</CardTitle>
              </div>
              <Button variant="link" className="h-auto p-0 text-xs text-violet-700">See more</Button>
            </CardHeader>
            <CardContent className="space-y-3">
              {cards.map((c, i) => (
                <div key={i} className="rounded-xl bg-gradient-to-tr from-violet-50 to-background p-4">
                  <div className="text-right text-xs font-semibold uppercase tracking-widest">{c.brand}</div>
                  <div className="mt-6 text-lg font-medium">*** ****** {c.last4}</div>
                  <div className="mt-6 text-xs text-muted-foreground">{c.name}</div>
                </div>
              ))}
              <div className="pt-2 text-[11px] text-muted-foreground">
                Check Card&apos;s availability <button className="text-violet-700 underline">here</button>
              </div>
              <div className="pt-2">
                <Button className="w-full rounded-lg bg-violet-600 text-white hover:bg-violet-700">+ Add New Card</Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
      </div>
      {/* Bottom row: Cash flow + Top merchants */}
      <div className="mx-auto mt-6 grid w-full max-w-[1440px] grid-cols-1 gap-6 md:grid-cols-2 px-5 md:px-8 lg:px-10">
        <Card>
          <CardHeader className="pb-2">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-violet-500" />
              <CardTitle className="text-base">Cash Flow</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                income: { label: "Income", color: "#a78bfa" },
                expense: { label: "Expense", color: "#fda4af" },
              }}
              className="h-[220px] w-full"
            >
              <AreaChart data={cashflowData}>
                <CartesianGrid vertical={false} strokeDasharray="3 3" />
                <XAxis dataKey="name" tickLine={false} axisLine={false} tickMargin={8} tick={{ fontSize: 12, fill: "#6b7280" }} />
                <YAxis tickLine={false} axisLine={false} tick={{ fontSize: 12, fill: "#6b7280" }} tickFormatter={(v)=>`$${(v/1000).toFixed(0)}k`} />
                <Area type="monotone" dataKey="income" stroke="#a78bfa" fill="#a78bfa" fillOpacity={0.25} strokeWidth={2} />
                <Area type="monotone" dataKey="expense" stroke="#fda4af" fill="#fda4af" fillOpacity={0.25} strokeWidth={2} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <ChartLegend content={<ChartLegendContent />} />
              </AreaChart>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-violet-500" />
                <CardTitle className="text-base">Top Merchants</CardTitle>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-12 px-1 text-xs font-medium text-muted-foreground mb-2">
              <div className="col-span-6">Vendor</div>
              <div className="col-span-3 text-right">Count</div>
              <div className="col-span-3 text-right">Total</div>
            </div>
            <Separator className="mb-2" />
            <div className="space-y-2">
              {topMerchants.map((m) => (
                <div key={m.vendor} className="grid grid-cols-12 items-center rounded-md px-1 py-2 hover:bg-muted/30">
                  <div className="col-span-6 text-sm">{m.vendor}</div>
                  <div className="col-span-3 text-right text-sm text-muted-foreground">{m.count}</div>
                  <div className="col-span-3 text-right font-mono text-sm">${m.total.toFixed(2)}</div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}


