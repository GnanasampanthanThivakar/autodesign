"use client";

import { Button } from "@/components/ui/button";

const templates = [
  { id: 1, name: "Neon Bold", tag: "Carousel", color: "bg-black" },
  { id: 2, name: "Minimalist", tag: "Story", color: "bg-gray-100" },
  { id: 3, name: "Corporate", tag: "LinkedIn PDF", color: "bg-blue-900" },
  { id: 4, name: "Tech Vibe", tag: "Post", color: "bg-purple-600" },
  { id: 5, name: "Editorial", tag: "Carousel", color: "bg-orange-500" },
  { id: 6, name: "Swiss Style", tag: "Story", color: "bg-red-600" },
];

export default function TemplatesPage() {
  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div>
        <h1 className="font-heading text-3xl mb-2 text-gray-900">Templates</h1>
        <p className="text-gray-500 text-lg">
          Start from a professionally designed base.
        </p>
      </div>

      <div className="flex gap-2 mb-8 overflow-x-auto pb-2 no-scrollbar">
        {["All", "Instagram", "LinkedIn", "Twitter"].map((tag) => (
            <Button 
                key={tag} 
                variant={tag === "All" ? "primary" : "secondary"} 
                size="sm"
                className={`rounded-lg px-4 h-9 shadow-none border-0 ${tag === "All" ? "bg-gray-900 text-white hover:bg-black" : "bg-gray-200 text-gray-700 hover:bg-gray-300"}`}
            >
                {tag}
            </Button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {templates.map((t) => (
            <div key={t.id} className="group cursor-pointer">
                <div className={`aspect-[4/5] ${t.color} rounded-[24px] mb-3 relative overflow-hidden`}>
                     {/* Preview Placeholder */}
                     <div className="absolute inset-0 flex items-center justify-center text-white/50 font-heading font-medium text-xl opacity-0 group-hover:opacity-100 transition-opacity">
                        Preview
                     </div>
                </div>
                <div className="flex flex-col px-1">
                    <h3 className="font-medium text-lg text-gray-900">{t.name}</h3>
                    <span className="text-sm text-gray-500">{t.tag}</span>
                </div>
            </div>
        ))}
      </div>
    </div>
  );
}
