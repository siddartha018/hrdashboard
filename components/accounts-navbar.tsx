"use client"

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
//import { Separator } from "@/components/ui/separator";
import { useTheme } from "next-themes";

const navItems = [
  { name: "Overview" },
  { name: "Accounts", active: true },
  { name: "Transactions" },
  { name: "Payment" },
  { name: "Savings" },
  { name: "Settings" },
];

export function AccountsNavbar() {
  const { theme, setTheme } = useTheme();

  return (
    <div className="sticky top-0 z-30 w-full border-b bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto flex h-16 w-full max-w-[1440px] items-center justify-between px-4 md:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-primary">
            {/* Simple logo circle */}
            <span className="text-sm font-bold">W</span>
          </div>
          <span className="hidden text-sm font-semibold sm:inline">Wee Bank</span>
        </div>

        <nav className="hidden items-center gap-2 rounded-full bg-muted/60 p-1 text-xs md:flex">
          {navItems.map((item) => (
            <Button
              key={item.name}
              size="sm"
              variant={item.active ? "secondary" : "ghost"}
              className={`rounded-full px-3 transition-colors ${
                item.active 
                  ? "bg-violet-100 text-violet-700" 
                  : "hover:bg-violet-50 hover:text-violet-600"
              }`}
            >
              {item.name}
            </Button>
          ))}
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


