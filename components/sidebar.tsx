"use client";

import Link from "next/link";
import { LayoutDashboard, PenTool, Settings, LogOut, FileText, Youtube } from "lucide-react";
import { usePathname } from "next/navigation";
import { cn } from "@/components/ui/button";

const navItems = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/dashboard" },
  { icon: PenTool, label: "Create New", href: "/dashboard/create" },
  { icon: FileText, label: "Templates", href: "/dashboard/templates" },

  { icon: LayoutDashboard, label: "30-Day Plan", href: "/dashboard/plan" },
  { icon: Youtube, label: "YouTube Studio", href: "/dashboard/youtube" },
  { icon: Settings, label: "Assets", href: "/dashboard/assets" },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 bg-white/80 backdrop-blur-xl border-r border-gray-100 min-h-screen flex flex-col fixed left-0 top-0 z-40 shadow-glass">
      <div className="h-20 flex items-center px-6 border-b border-gray-100">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 bg-brand-primary rounded-lg flex items-center justify-center text-white shadow-lg shadow-brand-primary/30 group-hover:scale-105 transition-transform">
            <span className="font-heading font-bold text-lg">A</span>
          </div>
          <span className="font-heading font-bold text-xl tracking-tight text-gray-900">
            AutoDesign
          </span>
        </Link>
      </div>

      <nav className="flex-1 px-4 py-8 space-y-1">
        {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
                <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                        "flex items-center gap-3 px-4 py-3 text-sm font-medium transition-all duration-200 rounded-xl",
                        isActive 
                            ? "bg-brand-primary/10 text-brand-primary" 
                            : "text-gray-500 hover:bg-gray-50 hover:text-gray-900"
                    )}
                >
                    <item.icon className={cn("w-5 h-5", isActive ? "text-brand-primary" : "text-gray-400")} />
                    {item.label}
                </Link>
            )
        })}
      </nav>

      <div className="p-4 border-t border-gray-100">
        <button className="flex items-center gap-3 w-full px-4 py-3 text-sm font-medium text-gray-500 hover:bg-red-50 hover:text-red-600 transition-colors rounded-xl">
            <LogOut className="w-5 h-5" />
            Sign Out
        </button>
      </div>
    </aside>
  );
}
