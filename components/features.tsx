const features = [
  {
    icon: <Wand2 className="w-6 h-6 text-brand-primary" />,
    title: "Generative Design",
    description: "Gemini 1.5 Pro integration for context-aware asset creation and visual reasoning.",
    bg: "bg-[#F0F4FC]" // Blue Tint
  },
  {
    icon: <Palette className="w-6 h-6 text-emerald-600" />,
    title: "Adaptive Branding",
    description: "Systems that learn your brand identity and apply it automatically to every output.",
    bg: "bg-[#E6F4EA]" // Green Tint
  },
  {
    icon: <Layout className="w-6 h-6 text-orange-600" />,
    title: "Liquid Layouts",
    description: "Content that reflows intelligently for any aspect ratio or platform constraint.",
    bg: "bg-[#FEF7E0]" // Orange Tint
  },
  {
    icon: <Share2 className="w-6 h-6 text-purple-600" />,
    title: "Instant Publish",
    description: "Direct integrations with LinkedIn and Instagram APIs for seamless workflows.",
    bg: "bg-[#F3E8FD]" // Purple Tint
  }
];

import { Share2, Wand2, Palette, Layout } from "lucide-react";

export function Features() {
  return (
    <section id="features" className="py-24 bg-white">
      <div className="container mx-auto px-4">
        
        <div className="mb-16">
          <h2 className="font-heading font-medium text-4xl mb-6 text-gray-900">
            Intelligent by design.
          </h2>
          <p className="font-body text-xl text-gray-500 max-w-2xl">
            A suite of tools designed to work together, powered by the latest in generative models.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className={`rounded-[28px] p-8 min-h-[300px] flex flex-col justify-between transition-all duration-200 hover:opacity-90 cursor-default ${feature.bg}`}
            >
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mb-4">
                 {feature.icon}
              </div>
              
              <div>
                <h3 className="font-heading font-medium text-xl mb-3 text-gray-900">{feature.title}</h3>
                <p className="font-body text-gray-600 leading-relaxed text-sm">
                    {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
