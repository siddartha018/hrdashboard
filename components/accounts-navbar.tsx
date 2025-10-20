"use client"

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useTheme } from "next-themes";
import Link from "next/link";
import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

const navItems = [
  { name: "ASD", href: "/asdpage", icon: "home" },
  { name: "NDV", href: "/ndvpage", icon: "users" },
  { name: "Deficiencies", href: "/deficienciespage", icon: "gift" },
];

const alliedUnits = [
  { name: "OWC", href: "/owcpage" },
  { name: "AOB", href: "/aobpage" },
  { name: "NRW", href: "/nrwpage" },
  { name: "SPV", href: "/spvpage" },
];

export function AccountsNavbar() {
  const { theme, setTheme } = useTheme();
  const [alliedOpen, setAlliedOpen] = useState(false);

  return (
    <div className="sticky top-0 z-30 w-full border-b bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto flex h-16 w-full max-w-[1440px] items-center justify-between px-4 md:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-primary">
            <span className="text-sm font-bold">W</span>
          </div>
          <span className="hidden text-sm font-semibold sm:inline">Wee Bank</span>
        </div>

        {/* Main Navbar for desktop */}
        <nav className="hidden items-center gap-2 rounded-full bg-muted/60 p-1 text-xs md:flex">
          {navItems.map((item) => (
            <Link key={item.name} href={item.href} className="rounded-full">
              <Button
                size="sm"
                variant="ghost"
                className="rounded-full px-3 transition-colors hover:bg-violet-50 hover:text-violet-600"
              >
                {item.name}
              </Button>
            </Link>
          ))}
          {/* Allied Units Dropdown */}
          <div className="relative">
            <Button
              size="sm"
              variant="ghost"
              onClick={() => setAlliedOpen((open) => !open)}
              className="rounded-full px-3 flex items-center gap-1 transition-colors hover:bg-violet-50 hover:text-violet-600"
              aria-haspopup="true"
              aria-expanded={alliedOpen}
              type="button"
            >
              Allied Units
              {alliedOpen ? (
                <ChevronUp className="w-4 h-4 ml-1" />
              ) : (
                <ChevronDown className="w-4 h-4 ml-1" />
              )}
            </Button>
            {alliedOpen && (
              <div className="absolute left-0 mt-2 min-w-[180px] rounded-lg bg-white border shadow-lg py-2 z-50">
                {alliedUnits.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className="block px-4 py-2 text-sm text-muted-foreground hover:bg-violet-50 hover:text-violet-600 rounded-none"
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
            )}
          </div>
        </nav>

        <div className="flex items-center gap-3">
          <Input placeholder="Search" className="hidden h-9 w-40 rounded-full md:block" />
          <Button 
            variant="ghost" 
            size="icon" 
            className="h-9 w-9 rounded-full"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          >
            <span aria-hidden>{theme === "dark" ? "☀️" : "🌙"}</span>
          </Button>
          <Button variant="ghost" size="icon" className="h-9 w-9 rounded-full">
            <span aria-hidden>🔔</span>
          </Button>
          <Avatar className="h-8 w-8">
            <AvatarFallback>YY</AvatarFallback>
          </Avatar>
        </div>
      </div>
    </div>
  );
}

