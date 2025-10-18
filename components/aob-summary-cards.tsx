"use client"

import { Calculator, Users, FileText, TrendingUp } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export function AOBSummaryCards() {
  const cards = [
    {
      title: "Total Budget",
      value: "₹2.4Cr",
      icon: Calculator,
      iconColor: "text-emerald-600 dark:text-emerald-400",
      bgGradient: "from-emerald-50 to-emerald-100 dark:from-emerald-950/50 dark:to-emerald-900/30",
      borderColor: "border-emerald-200 dark:border-emerald-800",
      trend: "+12%",
      trendColor: "text-green-600 dark:text-green-400"
    },
    {
      title: "Finance Staff",
      value: "320",
      icon: Users,
      iconColor: "text-indigo-600 dark:text-indigo-400",
      bgGradient: "from-indigo-50 to-indigo-100 dark:from-indigo-950/50 dark:to-indigo-900/30",
      borderColor: "border-indigo-200 dark:border-indigo-800",
      trend: "+8%",
      trendColor: "text-green-600 dark:text-green-400"
    },
    {
      title: "Pending Bills",
      value: "45",
      icon: FileText,
      iconColor: "text-amber-600 dark:text-amber-400",
      bgGradient: "from-amber-50 to-amber-100 dark:from-amber-950/50 dark:to-amber-900/30",
      borderColor: "border-amber-200 dark:border-amber-800",
      trend: "-15%",
      trendColor: "text-green-600 dark:text-green-400"
    },
    {
      title: "Approval Rate",
      value: "94.2%",
      icon: TrendingUp,
      iconColor: "text-teal-600 dark:text-teal-400",
      bgGradient: "from-teal-50 to-teal-100 dark:from-teal-950/50 dark:to-teal-900/30",
      borderColor: "border-teal-200 dark:border-teal-800",
      trend: "+2.8%",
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
