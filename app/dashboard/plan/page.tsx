"use client";

import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";
import { Calendar, Wand2, Upload } from "lucide-react";
import { useState } from "react";

export default function PlanPage() {
  const [isDragging, setIsDragging] = useState(false);

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div>
        <h1 className="font-heading text-3xl mb-2 text-gray-900">Content Planner</h1>
        <p className="text-gray-500 text-lg">
           Auto-generate a month of content.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Configuration Panel */}
        <div className="lg:col-span-1 space-y-6">
            <div className="bg-white p-6 rounded-[24px] border border-gray-200 shadow-sm space-y-6">
                <div className="space-y-2">
                    <Label className="text-gray-700 font-medium">1. Topic or Niche</Label>
                    <Input placeholder="E.g. Digital Marketing Tips" className="bg-gray-50 border-gray-200 rounded-xl" />
                </div>
                <div className="space-y-2">
                    <Label className="text-gray-700 font-medium">2. Target Month</Label>
                    <select className="flex h-11 w-full rounded-xl border border-gray-200 bg-gray-50 px-3 py-2 text-sm text-gray-700 focus:outline-none focus:border-brand-primary transition-all cursor-pointer">
                        <option>January 2026</option>
                        <option>February 2026</option>
                        <option>March 2026</option>
                    </select>
                </div>
                 <div className="space-y-2">
                    <Label className="text-gray-700 font-medium">3. Platform</Label>
                    <select className="flex h-11 w-full rounded-xl border border-gray-200 bg-gray-50 px-3 py-2 text-sm text-gray-700 focus:outline-none focus:border-brand-primary transition-all cursor-pointer">
                        <option>Instagram Carousel</option>
                        <option>LinkedIn PDF</option>
                        <option>Twitter Thread</option>
                    </select>
                </div>

                 <div className="pt-2">
                    <Button size="lg" className="w-full h-12 rounded-full bg-brand-primary hover:bg-blue-700 shadow-none font-medium text-base">
                        <Wand2 className="w-4 h-4 mr-2" /> Generate Plan
                    </Button>
                 </div>
            </div>

            {/* Upload Zone */}
             <div className="bg-white p-6 rounded-[24px] border border-gray-200 shadow-sm">
                 <Label className="mb-4 text-gray-700 font-medium block">Reference Style (Optional)</Label>
                 <div 
                    className={`border-2 border-dashed rounded-[16px] p-6 transition-all duration-300 flex flex-col items-center justify-center text-center gap-3 cursor-pointer
                        ${isDragging ? "border-brand-primary bg-blue-50" : "border-gray-200 hover:border-gray-300 hover:bg-gray-50"}
                    `}
                    onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                    onDragLeave={() => setIsDragging(false)}
                    onDrop={(e) => { e.preventDefault(); setIsDragging(false); }}
                >
                    <div className="bg-white p-3 rounded-full shadow-sm border border-gray-100">
                        <Upload className="w-5 h-5 text-gray-400" />
                    </div>
                    <span className="text-sm font-medium text-gray-600">Upload Reference</span>
                </div>
             </div>
        </div>

        {/* Calendar View */}
        <div className="lg:col-span-2">
             <div className="bg-white rounded-[28px] border border-gray-200 shadow-sm p-8 min-h-[600px]">
                <div className="flex items-center justify-between mb-8">
                     <h2 className="font-heading text-xl text-gray-900 flex items-center gap-2">
                        <Calendar className="w-5 h-5 text-gray-400" /> Calendar Preview
                     </h2>
                     <span className="bg-blue-50 text-brand-primary px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide">
                        Draft Mode
                     </span>
                </div>
                
                {/* Empty State Grid */}
                <div className="grid grid-cols-7 gap-px bg-gray-100 rounded-lg overflow-hidden border border-gray-200">
                    {["M", "T", "W", "T", "F", "S", "S"].map((day, i) => (
                        <div key={i} className="bg-gray-50 p-2 text-center text-xs font-medium text-gray-400">
                            {day}
                        </div>
                    ))}
                    {Array.from({ length: 35 }).map((_, i) => (
                        <div key={i} className="bg-white min-h-[80px] p-2 hover:bg-gray-50 transition-colors">
                            <span className="text-xs text-gray-300 font-medium">{i + 1}</span>
                        </div>
                    ))}
                </div>
             </div>
        </div>
      </div>
    </div>
  );
}
