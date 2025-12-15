"use client";

import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";
import { Sparkles, Instagram, Linkedin, Twitter, Youtube } from "lucide-react";
import { useState } from "react";

const platforms = [
  { id: "instagram", name: "Instagram", icon: Instagram, color: "text-pink-600" },
  { id: "linkedin", name: "LinkedIn", icon: Linkedin, color: "text-blue-700" },
  { id: "twitter", name: "Twitter", icon: Twitter, color: "text-black" },
  { id: "youtube", name: "YouTube", icon: Youtube, color: "text-red-600" },
];

export default function CreatePage() {
  const [selectedPlatform, setSelectedPlatform] = useState("instagram");

  return (
    <div className="max-w-3xl mx-auto py-8">
      
      <div className="text-center mb-12">
        <h1 className="font-heading text-4xl text-gray-900 mb-3">Start a new design</h1>
        <p className="font-body text-gray-500 text-lg">
          Select a platform and topic to generate assets.
        </p>
      </div>

      <div className="bg-white rounded-[24px] border border-gray-200 p-8 shadow-sm">
        <div className="space-y-10">
            
            {/* 1. Platform Selection */}
            <section className="space-y-4">
                <Label className="text-base font-medium text-gray-700">1. Choose Platform</Label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {platforms.map((p) => (
                        <button
                            key={p.id}
                            onClick={() => setSelectedPlatform(p.id)}
                            className={`flex flex-col items-center justify-center gap-3 p-6 rounded-[20px] transition-all duration-200 border-2 ${
                                selectedPlatform === p.id 
                                ? "bg-blue-50 border-brand-primary" 
                                : "bg-white border-gray-100 hover:bg-gray-50 hover:border-gray-200"
                            }`}
                        >
                            <p.icon className={`w-8 h-8 ${p.color}`} />
                            <span className={`font-medium text-sm ${selectedPlatform === p.id ? "text-brand-primary" : "text-gray-600"}`}>
                                {p.name}
                            </span>
                        </button>
                    ))}
                </div>
            </section>

            {/* 2. Topic / URL */}
            <section className="space-y-4">
                <Label className="text-base font-medium text-gray-700">2. What is it about?</Label>
                <div className="relative">
                     <Input 
                        placeholder="E.g. 5 Tips for Productivity..." 
                        className="h-16 pl-6 rounded-[16px] bg-gray-50 border-gray-200 focus:border-brand-primary focus:bg-white text-lg transition-all"
                     />
                </div>
            </section>

             {/* 3. Generate Button */}
             <div className="pt-4">
                 <Button size="lg" className="w-full h-14 rounded-full text-lg gap-2 bg-brand-primary hover:bg-blue-700 shadow-none">
                    <Sparkles className="w-5 h-5" /> Generate Drafts
                 </Button>
             </div>

        </div>
      </div>
    </div>
  );
}
