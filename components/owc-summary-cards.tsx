"use client"

import { Droplets, Users, AlertTriangle, TrendingUp } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export function OWCSummaryCards() {
  const cards = [
    {
      title: "Water Projects",
      value: "1,450",
      icon: Droplets,
      iconColor: "text-cyan-600 dark:text-cyan-400",
      bgGradient: "from-cyan-50 to-cyan-100 dark:from-cyan-950/50 dark:to-cyan-900/30",
      borderColor: "border-cyan-200 dark:border-cyan-800",
      trend: "+18%",
      trendColor: "text-green-600 dark:text-green-400"
    },
    {
      title: "Conservation Staff",
      value: "680",
      icon: Users,
      iconColor: "text-blue-600 dark:text-blue-400",
      bgGradient: "from-blue-50 to-blue-100 dark:from-blue-950/50 dark:to-blue-900/30",
      borderColor: "border-blue-200 dark:border-blue-800",
      trend: "+12%",
      trendColor: "text-green-600 dark:text-green-400"
    },
    {
      title: "Water Loss",
      value: "8.2%",
      icon: AlertTriangle,
      iconColor: "text-red-600 dark:text-red-400",
      bgGradient: "from-red-50 to-red-100 dark:from-red-950/50 dark:to-red-900/30",
      borderColor: "border-red-200 dark:border-red-800",
      trend: "-2.3%",
      trendColor: "text-green-600 dark:text-green-400"
    },
    {
      title: "Efficiency Rate",
      value: "91.8%",
      icon: TrendingUp,
      iconColor: "text-green-600 dark:text-green-400",
      bgGradient: "from-green-50 to-green-100 dark:from-green-950/50 dark:to-green-900/30",
      borderColor: "border-green-200 dark:border-green-800",
      trend: "+4.1%",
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
