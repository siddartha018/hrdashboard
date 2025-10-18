"use client"

import { Users, FileText, AlertTriangle, TrendingUp } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export function NDVSummaryCards() {
  const cards = [
    {
      title: "NDV Employees",
      value: "2,850",
      icon: Users,
      iconColor: "text-purple-600 dark:text-purple-400",
      bgGradient: "from-purple-50 to-purple-100 dark:from-purple-950/50 dark:to-purple-900/30",
      borderColor: "border-purple-200 dark:border-purple-800",
      trend: "+15%",
      trendColor: "text-green-600 dark:text-green-400"
    },
    {
      title: "Active Projects",
      value: "1,200",
      icon: FileText,
      iconColor: "text-blue-600 dark:text-blue-400",
      bgGradient: "from-blue-50 to-blue-100 dark:from-blue-950/50 dark:to-blue-900/30",
      borderColor: "border-blue-200 dark:border-blue-800",
      trend: "+22%",
      trendColor: "text-green-600 dark:text-green-400"
    },
    {
      title: "Pending Reviews",
      value: "340",
      icon: AlertTriangle,
      iconColor: "text-orange-600 dark:text-orange-400",
      bgGradient: "from-orange-50 to-orange-100 dark:from-orange-950/50 dark:to-orange-900/30",
      borderColor: "border-orange-200 dark:border-orange-800",
      trend: "-8%",
      trendColor: "text-green-600 dark:text-green-400"
    },
    {
      title: "Success Rate",
      value: "87.2%",
      icon: TrendingUp,
      iconColor: "text-emerald-600 dark:text-emerald-400",
      bgGradient: "from-emerald-50 to-emerald-100 dark:from-emerald-950/50 dark:to-emerald-900/30",
      borderColor: "border-emerald-200 dark:border-emerald-800",
      trend: "+3.1%",
      trendColor: "text-green-600 dark:text-green-400"
    }
  ]

  return (
    <div className="space-y-6">
      {/* Summary Cards Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {cards.map((card, index) => (
          <Card 
            key={index} 
            className={`relative overflow-hidden border-2 ${card.borderColor} bg-gradient-to-br ${card.bgGradient} shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02]`}
          >
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
              <CardTitle className="text-sm font-semibold text-muted-foreground">
                {card.title}
              </CardTitle>
              <div className={`p-2 rounded-lg bg-white/50 dark:bg-black/20 backdrop-blur-sm`}>
                <card.icon className={`h-5 w-5 ${card.iconColor}`} />
              </div>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="text-3xl font-bold text-foreground">
                {card.value}
              </div>
              <div className="flex items-center gap-2">
                <Badge 
                  variant="secondary" 
                  className={`text-xs font-medium ${card.trendColor} bg-transparent border-0 px-0`}
                >
                  {card.trend}
                </Badge>
                <span className="text-xs text-muted-foreground">vs last month</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
