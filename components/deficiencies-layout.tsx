"use client"

import { AppSidebar } from "@/components/app-sidebar"
import { ModernNavbar } from "@/components/modern-navbar"
import { SanctionOverview } from "@/components/sanction-overview"
import { TradeWise } from "@/components/trade-wise"
import { IndustrialComparison } from "@/components/industrial-comparison"
import {
  SidebarInset,
  SidebarProvider,
} from "@/components/ui/sidebar"

interface DeficienciesLayoutProps {
  title: string
  subtitle?: string
}

export function DeficienciesLayout({ title, subtitle }: DeficienciesLayoutProps) {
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
              
              {/* Main Content Grid - Only Charts and Trade Wise */}
              <div className="grid gap-6 lg:grid-cols-2">
                {/* Left Column */}
                <div className="space-y-6">
                  <SanctionOverview />
                </div>
                
                {/* Right Column */}
                <div className="space-y-6">
                  <IndustrialComparison />
                </div>
              </div>
              
              {/* Trade Wise Table - Full Width */}
              <div className="mt-6">
                <TradeWise />
              </div>
            </div>
          </SidebarInset>
        </div>
      </div>
    </SidebarProvider>
  )
}
