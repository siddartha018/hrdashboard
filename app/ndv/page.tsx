"use client"

import { AppSidebar } from "@/components/app-sidebar"
import { ModernNavbar } from "@/components/modern-navbar"
import { NDVSummaryCards } from "@/components/ndv-summary-cards"
import { NDVSanctionOverview } from "@/components/ndv-sanction-overview"
import { TradeWise } from "@/components/trade-wise"
import { HealthWise } from "@/components/health-wise"
import { NDVIndustrialComparison } from "@/components/ndv-industrial-comparison"
import { TransferTabs } from "@/components/transfer-tabs"
import { AwardsWise } from "@/components/awards-wise"
import {
  SidebarInset,
  SidebarProvider,
} from "@/components/ui/sidebar"

export default function NDVPage() {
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
                <h1 className="text-3xl font-bold tracking-tight">NDV Dashboard</h1>
                <p className="text-muted-foreground">Non-Departmental Ventures - Employee management and analytics</p>
              </div>
              
              {/* Summary Cards */}
              <NDVSummaryCards />
              
              {/* Main Content Grid */}
              <div className="grid gap-6 lg:grid-cols-2">
                {/* Left Column */}
                <div className="space-y-6">
                  <NDVSanctionOverview />
                  <TradeWise />
                  <HealthWise />
                </div>
                
                {/* Right Column */}
                <div className="space-y-6">
                  <NDVIndustrialComparison />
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
