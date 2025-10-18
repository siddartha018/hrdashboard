"use client"

import { AppSidebar } from "@/components/app-sidebar"
import { ModernNavbar } from "@/components/modern-navbar"
import { SummaryCards } from "@/components/summary-cards"
import { SanctionOverview } from "@/components/sanction-overview"
import { TradeWise } from "@/components/trade-wise"
import { HealthWise } from "@/components/health-wise"
import { IndustrialComparison } from "@/components/industrial-comparison"
import { TransferTabs } from "@/components/transfer-tabs"
import { AwardsWise } from "@/components/awards-wise"
import {
  SidebarInset,
  SidebarProvider,
} from "@/components/ui/sidebar"

interface DashboardLayoutProps {
  title: string
  subtitle?: string
}

export function DashboardLayout({ title, subtitle }: DashboardLayoutProps) {
  return (
    <SidebarProvider>
      <div className="flex h-screen w-full">
        <AppSidebar />
        <div className="flex flex-1 flex-col">
          <ModernNavbar />
          <SidebarInset>
            <div className="flex flex-1 flex-col gap-6 p-6">
              {/* Page Header */}
              <div className="space-y-2">
                <h1 className="text-3xl font-bold tracking-tight">{title}</h1>
                {subtitle && (
                  <p className="text-muted-foreground">{subtitle}</p>
                )}
              </div>
              
              {/* Summary Cards */}
              <SummaryCards />
              
              {/* Main Content Grid */}
              <div className="grid gap-6 lg:grid-cols-2">
                {/* Left Column */}
                <div className="space-y-6">
                  <SanctionOverview />
                  <TradeWise />
                  <HealthWise />
                </div>
                
                {/* Right Column */}
                <div className="space-y-6">
                  <IndustrialComparison />
                  <TransferTabs />
                  <AwardsWise />
                </div>
              </div>
            </div>
          </SidebarInset>
        </div>
      </div>
    </SidebarProvider>
  )
}
