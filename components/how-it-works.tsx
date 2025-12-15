"use client";

import { motion } from "framer-motion";

const steps = [
  {
    num: "1",
    title: "Paste URL or Topic",
    desc: "Drop a link to your blog, a YouTube video, or just type a raw idea."
  },
  {
    num: "2",
    title: "AI Analysis",
    desc: "Gemini extracts the key points, hooks, and structure automatically."
  },
  {
    num: "3",
    title: "Auto-Design",
    desc: "Our engine applies your Brand DNA and generates a carousel instantly."
  },
  {
    num: "4",
    title: "Publish",
    desc: "Download high-res PNGs or PDFs ready for LinkedIn and Instagram."
  }
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 bg-surface-container">
      <div className="container mx-auto px-4">
        
        <div className="mb-16 text-center md:text-left">
          <h2 className="font-heading font-medium text-4xl mb-4 text-gray-900">
            From Idea to Reality.
          </h2>
          <p className="font-body text-xl text-gray-500 max-w-xl">
              A simple, four-step workflow designed for speed.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, index) => (
                <div 
                    key={index}
                    className="bg-white rounded-[24px] p-8 border border-gray-100 shadow-sm relative overflow-hidden group hover:shadow-md transition-shadow"
                >
                    <div className="w-12 h-12 rounded-full bg-brand-primary/10 text-brand-primary font-heading font-bold text-xl flex items-center justify-center mb-6 group-hover:bg-brand-primary group-hover:text-white transition-colors">
                        {step.num}
                    </div>
                    
                    <h3 className="font-heading text-xl font-medium mb-3 text-gray-900">{step.title}</h3>
                    <p className="font-body text-gray-600 leading-relaxed text-sm">
                        {step.desc}
                    </p>
                </div>
            ))}
        </div>

      </div>
    </section>
  );
}
