"use client"

import { Building, Users, FileText, TrendingUp } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export function SPVSummaryCards() {
  const cards = [
    {
      title: "Active Projects",
      value: "28",
      icon: Building,
      iconColor: "text-violet-600 dark:text-violet-400",
      bgGradient: "from-violet-50 to-violet-100 dark:from-violet-950/50 dark:to-violet-900/30",
      borderColor: "border-violet-200 dark:border-violet-800",
      trend: "+4",
      trendColor: "text-green-600 dark:text-green-400"
    },
    {
      title: "Project Staff",
      value: "450",
      icon: Users,
      iconColor: "text-sky-600 dark:text-sky-400",
      bgGradient: "from-sky-50 to-sky-100 dark:from-sky-950/50 dark:to-sky-900/30",
      borderColor: "border-sky-200 dark:border-sky-800",
      trend: "+18%",
      trendColor: "text-green-600 dark:text-green-400"
    },
    {
      title: "Completed Tasks",
      value: "1,240",
      icon: FileText,
      iconColor: "text-emerald-600 dark:text-emerald-400",
      bgGradient: "from-emerald-50 to-emerald-100 dark:from-emerald-950/50 dark:to-emerald-900/30",
      borderColor: "border-emerald-200 dark:border-emerald-800",
      trend: "+25%",
      trendColor: "text-green-600 dark:text-green-400"
    },
    {
      title: "Project Success",
      value: "96.4%",
      icon: TrendingUp,
      iconColor: "text-rose-600 dark:text-rose-400",
      bgGradient: "from-rose-50 to-rose-100 dark:from-rose-950/50 dark:to-rose-900/30",
      borderColor: "border-rose-200 dark:border-rose-800",
      trend: "+1.2%",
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
