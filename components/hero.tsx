"use client";

import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";

export function Hero() {
  return (
    <section className="relative w-full min-h-screen flex flex-col pt-32 pb-20 bg-white overflow-hidden">
      
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 z-0 opacity-10">
        <svg className="w-full h-full" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <pattern id="grid-pattern" width="40" height="40" patternUnits="userSpaceOnUse">
                    <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#1A73E8" strokeWidth="1"/>
                </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid-pattern)" />
        </svg>
      </div>

    <div className="absolute inset-0 z-0 bg-gradient-to-b from-transparent via-white/50 to-white pointer-events-none"></div>
      
      <div className="container px-4 z-10 flex flex-col items-center text-center gap-12">
        
        {/* Headline */}
        <div className="max-w-4xl space-y-6">
            <h1 className="font-heading font-medium text-6xl md:text-7xl tracking-tight leading-[1.05] text-gray-900">
            Design at the speed of <br/>
            <span className="text-brand-primary">thought.</span>
            </h1>
            <p className="font-body text-xl text-gray-500 max-w-2xl mx-auto leading-relaxed">
            The intelligent design engine for marketing teams. <br className="hidden md:block"/>
            create on-brand assets in seconds, not hours.
            </p>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-3">
          <Button size="lg" className="h-12 px-8 text-base font-medium bg-brand-primary hover:bg-blue-700 shadow-none">
            Get Started
          </Button>
          <Button variant="outline" size="lg" className="h-12 px-8 text-base font-medium text-gray-600 border-gray-300 hover:bg-gray-50">
            View Pricing
          </Button>
        </div>

        {/* Flat Visual Mockup */}
        <div className="mt-12 w-full max-w-6xl aspect-[16/10] bg-surface-container rounded-[32px] border border-gray-200 p-3 shadow-none overflow-hidden">
            <div className="w-full h-full bg-white rounded-[24px] shadow-sm border border-gray-100 overflow-hidden relative group">
                  {/* Standard App Header Placeholder */}
                  <div className="h-14 border-b border-gray-100 flex items-center justify-between px-6 bg-white">
                      <div className="flex gap-4 items-center">
                          <div className="w-6 h-6 rounded-full bg-surface-container"></div>
                          <div className="h-2 w-24 bg-surface-container rounded-full"></div>
                      </div>
                      <div className="h-8 w-24 bg-brand-primary/10 rounded-full"></div>
                  </div>

                  {/* Clean Content Area */}
                  <div className="p-8 grid grid-cols-12 gap-6 h-full bg-white">
                        <div className="col-span-3 bg-surface-container rounded-2xl h-3/4"></div>
                        <div className="col-span-9 grid grid-rows-2 gap-6 h-3/4">
                             <div className="bg-surface-container rounded-2xl"></div>
                             <div className="grid grid-cols-2 gap-6">
                                  <div className="bg-surface-container rounded-2xl"></div>
                                  <div className="bg-surface-container rounded-2xl"></div>
                             </div>
                        </div>
                  </div>

                  {/* Hover State: Reveal Real Screenshot (Simulated) */}
                   <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=2074&auto=format&fit=crop')] bg-cover bg-top opacity-0 group-hover:opacity-10 transition-opacity duration-700"></div>
            </div>
        </div>

      </div>
    </section>
  );
}
