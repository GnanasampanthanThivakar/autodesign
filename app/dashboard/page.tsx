"use client";

import { motion } from "framer-motion";
import { Plus, ArrowUpRight, Wand2, Clock, CheckCircle } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const stats = [
  { label: "Total Assets", value: "1,240", change: "+12%", icon: Wand2, bg: "bg-blue-100", text: "text-blue-700" },
  { label: "Hours Saved", value: "86h", change: "+24%", icon: Clock, bg: "bg-emerald-100", text: "text-emerald-700" },
  { label: "Active Brands", value: "4", change: null, icon: CheckCircle, bg: "bg-orange-100", text: "text-orange-700" },
];

export default function DashboardPage() {
  return (
    <div className="max-w-6xl mx-auto space-y-8">
      
      {/* Welcome Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading text-3xl text-gray-900 mb-1">Welcome back, Thiva</h1>
          <p className="font-body text-gray-500">Here's what's happening with your projects.</p>
        </div>
        <Link href="/dashboard/create">
            <Button className="rounded-full shadow-none h-12 px-6 gap-2 bg-brand-primary hover:bg-blue-700 text-white font-medium">
                <Plus className="w-5 h-5" />
                New Design
            </Button>
        </Link>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white rounded-[24px] p-6 flex flex-col justify-between h-40 shadow-sm border border-gray-100 transition-all hover:shadow-md">
            <div className="flex items-start justify-between">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center ${stat.bg}`}>
                    <stat.icon className={`w-6 h-6 ${stat.text}`} />
                </div>
                {stat.change && (
                  <span className="bg-green-50 text-green-700 px-3 py-1 rounded-full text-sm font-medium flex items-center gap-1">
                    <ArrowUpRight className="w-3 h-3" /> {stat.change}
                  </span>
                )}
            </div>
            <div>
                 <h2 className="text-3xl font-heading text-gray-900 tracking-tight">{stat.value}</h2>
                 <p className="text-sm font-medium text-gray-500">{stat.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Activity (Placeholder) */}
      <div className="bg-white rounded-[28px] p-8 min-h-[400px] border border-gray-100 shadow-sm">
        <h3 className="font-heading text-xl text-gray-900 mb-6">Recent Activity</h3>
        <div className="flex flex-col items-center justify-center h-64 text-center space-y-4">
            <div className="w-40 h-40 bg-gray-50 rounded-full flex items-center justify-center mb-4">
                 <img src="https://cdni.iconscout.com/illustration/premium/thumb/empty-state-2130362-1800926.png" className="w-32 opacity-50 mix-blend-multiply" alt="No Data" /> 
            </div>
            <p className="text-gray-500">No recent designs generated.</p>
            <Button variant="ghost" className="text-brand-primary">Create your first design</Button>
        </div>
      </div>

    </div>
  );
}
