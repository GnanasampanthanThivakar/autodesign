"use client";

import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/input";
import { Plus, Upload, Trash2, ChevronRight } from "lucide-react";

export default function AssetsPage() {
  return (
    <div className="max-w-3xl mx-auto space-y-10">
      <div>
        <h1 className="font-heading text-3xl mb-2 text-gray-900">Brand Assets</h1>
        <p className="text-gray-500 text-lg">
          Manage your logos, colors, and fonts.
        </p>
      </div>

      <div className="space-y-8">
        
        {/* Logos List */}
        <section>
             <h2 className="font-heading text-lg text-gray-900 mb-4 px-1">Logos</h2>
             <div className="bg-white rounded-[20px] border border-gray-200 overflow-hidden">
                 <div className="p-4 flex items-center gap-4 border-b border-gray-100 hover:bg-gray-50 transition-colors cursor-pointer group">
                      <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center text-xs font-medium text-gray-500 border border-gray-200 border-dashed">
                          Primary
                      </div>
                      <div className="flex-1">
                          <p className="font-medium text-gray-900">Primary Logo</p>
                          <p className="text-sm text-gray-500">logo_dark.svg</p>
                      </div>
                      <Button size="sm" variant="ghost" className="opacity-0 group-hover:opacity-100">Edit</Button>
                 </div>
                 <div className="p-4 flex items-center justify-center hover:bg-gray-50 transition-colors cursor-pointer text-brand-primary font-medium gap-2">
                      <Upload className="w-4 h-4" /> Upload New Logo
                 </div>
             </div>
        </section>

        {/* Colors List */}
        <section>
             <h2 className="font-heading text-lg text-gray-900 mb-4 px-1">Colors</h2>
             <div className="bg-white rounded-[20px] border border-gray-200 overflow-hidden divide-y divide-gray-100">
                {[
                    { label: "Primary", hex: "#1A73E8", bg: "bg-brand-primary" },
                    { label: "Secondary", hex: "#10B981", bg: "bg-brand-accent" },
                    { label: "Surface", hex: "#F3F6FC", bg: "bg-[#F3F6FC]" }
                ].map((color, i) => (
                     <div key={i} className="p-4 flex items-center gap-4 hover:bg-gray-50 transition-colors cursor-pointer">
                        <div className={`w-10 h-10 rounded-full ${color.bg} border border-black/5`}></div>
                        <div className="flex-1">
                             <p className="font-medium text-gray-900">{color.label}</p>
                             <p className="text-sm text-gray-500 font-mono">{color.hex}</p>
                        </div>
                        <ChevronRight className="w-5 h-5 text-gray-400" />
                     </div>
                ))}
            </div>
        </section>

        {/* Typography List */}
         <section>
             <h2 className="font-heading text-lg text-gray-900 mb-4 px-1">Typography</h2>
             <div className="bg-white rounded-[20px] border border-gray-200 overflow-hidden divide-y divide-gray-100">
                <div className="p-4 hover:bg-gray-50 transition-colors cursor-pointer">
                     <p className="text-xs font-medium text-gray-500 mb-1 uppercase tracking-wider">Heading</p>
                     <p className="text-xl font-heading text-gray-900">Google Sans</p>
                </div>
                 <div className="p-4 hover:bg-gray-50 transition-colors cursor-pointer">
                     <p className="text-xs font-medium text-gray-500 mb-1 uppercase tracking-wider">Body</p>
                     <p className="text-xl font-body text-gray-900">Inter</p>
                </div>
            </div>
        </section>

      </div>
    </div>
  );
}
