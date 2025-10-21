"use client"

import { Users, FileText, AlertTriangle, TrendingUp } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export function SummaryCards() {
  const cards = [
    {
      title: "Sanction",
      value: "7,000",
      icon: Users,
      iconColor: "text-violet-600 dark:text-violet-400",
      bgGradient: "from-violet-50 to-violet-100 dark:from-violet-950/50 dark:to-violet-900/30",
      borderColor: "border-violet-200 dark:border-violet-800",
      trend: "+12%",
      trendColor: "text-emerald-600 dark:text-emerald-400"
    },
    {
      title: "Active Employees",
      value: "5,400",
      icon: FileText,
      iconColor: "text-violet-500 dark:text-violet-300",
      bgGradient: "from-violet-50/80 to-violet-100/80 dark:from-violet-950/40 dark:to-violet-900/20",
      borderColor: "border-violet-200/80 dark:border-violet-800/80",
      trend: "+8%",
      trendColor: "text-emerald-600 dark:text-emerald-400"
    },
    {
      title: "Deficiency",
      value: "1,600",
      icon: AlertTriangle,
      iconColor: "text-violet-700 dark:text-violet-300",
      bgGradient: "from-violet-100 to-violet-200 dark:from-violet-900/60 dark:to-violet-800/40",
      borderColor: "border-violet-300 dark:border-violet-700",
      trend: "-5%",
      trendColor: "text-red-600 dark:text-red-400"
    },
    {
      title: "Deficiency %",
      value: "22.3%",
      icon: TrendingUp,
      iconColor: "text-violet-600 dark:text-violet-400",
      bgGradient: "from-violet-50 to-violet-100 dark:from-violet-950/50 dark:to-violet-900/30",
      borderColor: "border-violet-200 dark:border-violet-800",
      trend: "-2.1%",
      trendColor: "text-red-600 dark:text-red-400"
    }
  ]

  return (
    <div className="space-y-4">
      {/* Summary Cards Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {cards.map((card, index) => (
          <Card 
            key={index} 
            className={`relative overflow-hidden border-2 ${card.borderColor} bg-gradient-to-br ${card.bgGradient} shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02] p-3 min-h-0`}
          >
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 px-0">
              <CardTitle className="text-xs font-semibold text-muted-foreground">
                {card.title}
              </CardTitle>
              <div className={`p-1 rounded-md bg-white/50 dark:bg-black/20 backdrop-blur-sm`}>
                <card.icon className={`h-4 w-4 ${card.iconColor}`} />
              </div>
            </CardHeader>
            <CardContent className="space-y-1 px-0 pb-0">
              <div className="text-2xl font-bold text-foreground leading-tight">
                {card.value}
              </div>
              <div className="flex items-center gap-1">
                <Badge 
                  variant="secondary" 
                  className={`text-xs font-medium ${card.trendColor} bg-transparent border-0 px-0 py-0`}
                >
                  {card.trend}
                </Badge>
                <span className="text-[11px] text-muted-foreground">vs last month</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
      
    </div>
  )
}
