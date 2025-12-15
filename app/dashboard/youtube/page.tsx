"use client";

import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";
import { Youtube, Wand2, RefreshCw, Copy, Download } from "lucide-react";

export default function YoutubePage() {
  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div>
        <h1 className="font-heading text-3xl mb-2 text-gray-900 flex items-center gap-3">
             <Youtube className="w-8 h-8 text-red-600" />
             YouTube Studio
        </h1>
        <p className="text-gray-500 text-lg">
          Viral Titles, SEO Descriptions, and Click-Worthy Thumbnails.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column: Input & Text Gen */}
        <div className="lg:col-span-1 space-y-6">
            <div className="bg-white p-6 rounded-[24px] border border-gray-200 shadow-sm space-y-6">
                <div className="space-y-2">
                    <Label className="text-gray-700">Video Topic / Idea</Label>
                    <Input placeholder="E.g. Review of the iPhone 16 Pro" className="bg-gray-50 border-gray-200 rounded-xl" />
                </div>
                <div className="space-y-2">
                    <Label className="text-gray-700">Tone</Label>
                    <select className="flex h-11 w-full rounded-xl border border-gray-200 bg-gray-50 px-3 py-2 text-sm text-gray-700 focus:outline-none focus:border-brand-primary transition-all cursor-pointer">
                        <option>Clickbaity (High CTR)</option>
                        <option>Educational / Search</option>
                        <option>Professional / Corporate</option>
                        <option>Storytelling</option>
                    </select>
                </div>
                <Button size="lg" className="w-full gap-2 rounded-full h-12 bg-red-600 hover:bg-red-700 text-white shadow-none">
                    <Wand2 className="w-4 h-4" /> Generate Ideas
                </Button>
            </div>

            {/* Generated Titles Mockup */}
            <div className="bg-surface-container rounded-[24px] p-6 space-y-4">
                 <div className="flex items-center justify-between text-gray-500 text-xs font-bold uppercase tracking-wider">
                    <span>Generated Titles</span>
                    <RefreshCw className="w-3.5 h-3.5 cursor-pointer hover:text-gray-900 transition-colors" />
                 </div>
                 {[1, 2, 3].map((i) => (
                     <div key={i} className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-all cursor-pointer group relative">
                        <p className="font-medium text-sm text-gray-900 pr-6 leading-relaxed">
                            {["Stop buying the iPhone 15!", "iPhone 16 Pro: The Honest Review", "Is Apple FINISHED?"][i-1]}
                        </p>
                        <Copy className="w-3.5 h-3.5 absolute top-4 right-4 text-gray-300 group-hover:text-gray-500 transition-colors" />
                     </div>
                 ))}
            </div>
        </div>

        {/* Right Column: Visuals (Thumbnail) */}
        <div className="lg:col-span-2 space-y-6">
             <div className="bg-white p-8 rounded-[28px] border border-gray-200 shadow-sm">
                 <div className="flex items-center justify-between mb-6">
                     <h2 className="font-heading text-xl text-gray-900">Thumbnail Concepts</h2>
                     <Button variant="outline" size="sm" className="gap-2 rounded-full border-gray-200 text-gray-600 hover:bg-gray-50">
                        <Download className="w-4 h-4" /> Export All
                     </Button>
                 </div>

                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                     {[1, 2, 3, 4].map((i) => (
                         <div key={i} className="group cursor-pointer">
                             <div className="aspect-video bg-gray-100 rounded-xl overflow-hidden relative border border-gray-100 group-hover:border-red-100 transition-colors">
                                 {/* Mockup Visuals */}
                                 <div className="absolute inset-0 flex items-center justify-center flex-col gap-2">
                                     <div className={`w-full h-full ${['bg-red-500', 'bg-blue-500', 'bg-yellow-400', 'bg-purple-600'][i-1]} opacity-10 absolute`}></div>
                                     <div className="text-center z-10">
                                         <span className="font-heading font-black text-2xl uppercase text-gray-800 leading-none block transform -rotate-1">
                                            {["DON'T BUY", "GAME OVER", "SECRET", "WTF?"][i-1]}
                                         </span>
                                     </div>
                                 </div>
                             </div>
                             <p className="mt-3 font-medium text-sm text-center text-gray-500 group-hover:text-red-600 transition-colors">Variant {i}</p>
                         </div>
                     ))}
                 </div>
             </div>
        </div>

      </div>
    </div>
  );
}
